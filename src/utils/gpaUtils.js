// src/utils/gpaUtils.js

// =========================================================================
// 1. DECOUPLED CONFIGURATIONS (Saves time when transitioning to Sprint 2!)
// =========================================================================

/**
 * Standard Central Mindanao University (CMU) Percentage-to-Point Scale Mapping.
 * Format: Minimum Percentage Required -> Corresponding Numerical Grade Point
 */
export const CMU_GRADING_SCALE = [
  { minPercent: 94, point: 1.00, remarks: 'Excellent' },
  { minPercent: 88, point: 1.25, remarks: 'Excellent' },
  { minPercent: 82, point: 1.50, remarks: 'Very Good' },
  { minPercent: 76, point: 1.75, remarks: 'Very Good' },
  { minPercent: 70, point: 2.00, remarks: 'Good' },
  { minPercent: 64, point: 2.25, remarks: 'Good' },
  { minPercent: 58, point: 2.50, remarks: 'Satisfactory' },
  { minPercent: 52, point: 2.75, remarks: 'Satisfactory' },
  { minPercent: 50, point: 3.00, remarks: 'Passed' },
  { minPercent: 0,  point: 5.00, remarks: 'Failed' }, // Default failing point
];

/**
 * Default weights assigned to academic terms.
 */
export const DEFAULT_TERM_WEIGHTS = {
  midterm: 0.33, // 33%
  final: 0.67,   // 67%
};


// =========================================================================
// 2. CONVERSION STRATEGY
// =========================================================================

/**
 * Maps a final score percentage to a point grade using a specific grading strategy (defaults to CMU).
 */
export function percentToPointGrade(percent, scale = CMU_GRADING_SCALE) {
  if (percent === null || percent === undefined || isNaN(percent)) return null;
  
  // Sort descending by minimum percentage to evaluate highest matches first
  const sortedScale = [...scale].sort((a, b) => b.minPercent - a.minPercent);
  
  const matchedGrade = sortedScale.find((tier) => percent >= tier.minPercent);
  return matchedGrade ? matchedGrade.point : 5.00; // Fail-safe default
}


// =========================================================================
// 3. MATH ENGINE COMPUTATIONS
// =========================================================================

/**
 * Calculates the percentage performance for an individual grade component.
 * e.g., Quizzes: [8/10, 9/10] -> 17/20 -> 85%
 */
export function calculateComponentPercentage(scores) {
  if (!scores || scores.length === 0) return 0;

  const totalEarned = scores.reduce((sum, s) => sum + Number(s.score || 0), 0);
  const totalPossible = scores.reduce((sum, s) => sum + Number(s.total || 0), 0);

  if (totalPossible === 0) return 0;
  return (totalEarned / totalPossible) * 100;
}

/**
 * Calculates the weighted percentage of a single subject.
 * Processes components within Midterm and Final terms using decoupled configurations.
 */
export function calculateSubjectPercentage(components, termWeights = DEFAULT_TERM_WEIGHTS) {
  if (!components || components.length === 0) return 0;

  // 1. Group components by term and calculate the total weight for normalization
  const termComponents = {
    midterm: components.filter((c) => c.term === 'midterm'),
    final: components.filter((c) => c.term === 'final'),
  };

  const calculateTermRawScore = (componentsInTerm) => {
    if (componentsInTerm.length === 0) return null;

    let totalEarnedWeighted = 0;
    let totalWeightInTerm = 0;

    componentsInTerm.forEach((comp) => {
      const compPercent = calculateComponentPercentage(comp.scores || []);
      const compWeight = Number(comp.weight || 0);

      totalEarnedWeighted += (compPercent * (compWeight / 100));
      totalWeightInTerm += (compWeight / 100);
    });

    // Normalize in case the component weights within a term don't perfectly sum to 100%
    return totalWeightInTerm > 0 ? (totalEarnedWeighted / totalWeightInTerm) : 0;
  };

  const midtermRaw = calculateTermRawScore(termComponents.midterm);
  const finalRaw = calculateTermRawScore(termComponents.final);

  // 2. Handle cases where a term is still fully blank (e.g. no midterm grades yet)
  if (midtermRaw === null && finalRaw === null) return 0;
  if (midtermRaw === null) return finalRaw; // If midterms don't exist, treat finals as 100%
  if (finalRaw === null) return midtermRaw; // If finals don't exist, treat midterms as 100%

  // 3. Blend terms using academic weights (33% / 67%)
  return (midtermRaw * termWeights.midterm) + (finalRaw * termWeights.final);
}

/**
 * Computes the GWA (General Weighted Average) across multiple subjects.
 * GWA = Sum(Subject Point * Subject Units) / Sum(Units)
 */
export function calculateSemesterGWA(subjects) {
  if (!subjects || subjects.length === 0) return 0.00;

  let totalWeightedPoints = 0;
  let totalUnits = 0;

  subjects.forEach((subj) => {
    // Only calculate GWA using subjects that have a cached point grade assigned
    if (subj.final_grade_point !== null && subj.final_grade_point !== undefined) {
      const units = Number(subj.units || 0);
      totalWeightedPoints += (Number(subj.final_grade_point) * units);
      totalUnits += units;
    }
  });

  if (totalUnits === 0) return 0.00;
  
  // GWA is rounded to two decimal places
  return Number((totalWeightedPoints / totalUnits).toFixed(2));
}