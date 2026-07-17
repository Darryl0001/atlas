// src/services/api.js
import { supabase } from '../lib/supabaseClient';

// ==========================================
// 1. SEMESTERS CRUD
// ==========================================

/**
 * Fetches all semesters belonging to the logged-in user.
 */
export async function getSemesters(userId) {
  const { data, error } = await supabase
    .from('semesters')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching semesters:', error.message);
    throw error;
  }
  return data;
}

/**
 * Creates a new academic semester.
 */
export async function createSemester(userId, name) {
  const { data, error } = await supabase
    .from('semesters')
    .insert([{ user_id: userId, name }])
    .select()
    .single();

  if (error) {
    console.error('Error creating semester:', error.message);
    throw error;
  }
  return data;
}

/**
 * Deletes a semester. Cascades down to automatically purge subjects, components, and scores.
 */
export async function deleteSemester(userId, semesterId) {
  const { error } = await supabase
    .from('semesters')
    .delete()
    .eq('id', semesterId)
    .eq('user_id', userId); // Extra safety line

  if (error) {
    console.error('Error deleting semester:', error.message);
    throw error;
  }
  return true;
}


// ==========================================
// 2. SUBJECTS CRUD
// ==========================================

/**
 * Creates a new subject under a specific semester.
 */
export async function createSubject(userId, { semesterId, name, code, units, status = 'active' }) {
  const { data, error } = await supabase
    .from('subjects')
    .insert([{ 
      user_id: userId, 
      semester_id: semesterId, 
      name, 
      code, 
      units, 
      status 
    }])
    .select()
    .single();

  if (error) {
    console.error('Error creating subject:', error.message);
    throw error;
  }
  return data;
}

/**
 * Caches the calculated final point grade back to the database.
 * This is crucial for instantly displaying GPA charts on the dashboard without re-computing on every mount.
 */
export async function updateSubjectCachedGrade(userId, subjectId, finalGradePoint) {
  const { data, error } = await supabase
    .from('subjects')
    .update({ final_grade_point: finalGradePoint })
    .eq('id', subjectId)
    .eq('user_id', userId)
    .select()
    .single();

  if (error) {
    console.error('Error updating cached grade point:', error.message);
    throw error;
  }
  return data;
}

/**
 * Deletes a subject.
 */
export async function deleteSubject(userId, subjectId) {
  const { error } = await supabase
    .from('subjects')
    .delete()
    .eq('id', subjectId)
    .eq('user_id', userId);

  if (error) {
    console.error('Error deleting subject:', error.message);
    throw error;
  }
  return true;
}


// ==========================================
// 3. GRADE COMPONENTS CRUD
// ==========================================

/**
 * Creates a grade component (e.g., 'Quizzes', 'Exams') for a term ('midterm' or 'final').
 */
export async function createComponent(userId, { subjectId, term, name, weight }) {
  const { data, error } = await supabase
    .from('grade_components')
    .insert([{ 
      user_id: userId, 
      subject_id: subjectId, 
      term, 
      name, 
      weight 
    }])
    .select()
    .single();

  if (error) {
    console.error('Error creating grade component:', error.message);
    throw error;
  }
  return data;
}

/**
 * Deletes a grade component.
 */
export async function deleteComponent(userId, componentId) {
  const { error } = await supabase
    .from('grade_components')
    .delete()
    .eq('id', componentId)
    .eq('user_id', userId);

  if (error) {
    console.error('Error deleting grade component:', error.message);
    throw error;
  }
  return true;
}


// ==========================================
// 4. SCORES CRUD
// ==========================================

/**
 * Records an individual graded score (e.g., Quiz 1: 8.5/10) under a component.
 */
export async function createScore(userId, { componentId, name, score, total }) {
  const { data, error } = await supabase
    .from('scores')
    .insert([{ 
      user_id: userId, 
      component_id: componentId, 
      name, 
      score, 
      total 
    }])
    .select()
    .single();

  if (error) {
    console.error('Error creating score record:', error.message);
    throw error;
  }
  return data;
}

/**
 * Deletes a score record.
 */
export async function deleteScore(userId, scoreId) {
  const { error } = await supabase
    .from('scores')
    .delete()
    .eq('id', scoreId)
    .eq('user_id', userId);

  if (error) {
    console.error('Error deleting score:', error.message);
    throw error;
  }
  return true;
}


// ==========================================
// 5. THE MEGA RELATIONAL RECURSIVE TREE QUERY
// ==========================================

/**
 * Pulls a complete semester structure including all children subjects, components, and scores
 * in ONE optimized relational query.
 */
export async function getSemesterDetails(userId, semesterId) {
  const { data, error } = await supabase
    .from('semesters')
    .select(`
      id,
      name,
      created_at,
      subjects (
        id,
        code,
        name,
        units,
        final_grade_point,
        status,
        grade_components (
          id,
          term,
          name,
          weight,
          scores (
            id,
            name,
            score,
            total
          )
        )
      )
    `)
    .eq('id', semesterId)
    .eq('user_id', userId)
    .single();

  if (error) {
    console.error('Error executing recursive semester load:', error.message);
    throw error;
  }
  return data;
}