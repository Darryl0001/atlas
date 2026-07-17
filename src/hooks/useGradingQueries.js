// src/hooks/useGradingQueries.js
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import * as api from '../services/api';

// ==========================================
// 1. READ HOOKS (Fetching Data)
// ==========================================

/**
 * Hook to fetch all semesters for the current user.
 */
export function useSemesters() {
  const { user } = useAuth();
  
  return useQuery({
    queryKey: ['semesters', user?.id],
    queryFn: () => api.getSemesters(user.id),
    enabled: !!user?.id, // Only run the query if the user is authenticated
  });
}

/**
 * Hook to fetch the complete nested tree of a specific semester.
 */
export function useSemesterDetails(semesterId) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['semester', semesterId, user?.id],
    queryFn: () => api.getSemesterDetails(user.id, semesterId),
    enabled: !!user?.id && !!semesterId,
  });
}


// ==========================================
// 2. MUTATION HOOKS (Writing Data)
// ==========================================

/**
 * Hook to create a new semester.
 */
export function useCreateSemester() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (name) => api.createSemester(user.id, name),
    onSuccess: () => {
      // Invalidate semesters list cache to trigger an auto-refresh in the UI
      queryClient.invalidateQueries({ queryKey: ['semesters', user?.id] });
    },
  });
}

/**
 * Hook to delete a semester.
 */
export function useDeleteSemester() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (semesterId) => api.deleteSemester(user.id, semesterId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['semesters', user?.id] });
    },
  });
}

/**
 * Hook to add a new subject.
 */
export function useCreateSubject(semesterId) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (subjectData) => api.createSubject(user.id, { semesterId, ...subjectData }),
    onSuccess: () => {
      // Force refresh of the semester details tree view
      queryClient.invalidateQueries({ queryKey: ['semester', semesterId, user?.id] });
    },
  });
}

/**
 * Hook to cache the calculated point grade.
 */
export function useUpdateSubjectCachedGrade(semesterId) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ subjectId, finalGradePoint }) => 
      api.updateSubjectCachedGrade(user.id, subjectId, finalGradePoint),
    onSuccess: () => {
      // Clean both caches sequentially to update both the detail page and GWA metrics on the dashboard
      queryClient.invalidateQueries({ queryKey: ['semester', semesterId, user?.id] });
      queryClient.invalidateQueries({ queryKey: ['semesters', user?.id] });
    },
  });
}

/**
 * Hook to create a grade component (e.g. Quizzes, Exams).
 */
export function useCreateComponent(semesterId) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (componentData) => api.createComponent(user.id, componentData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['semester', semesterId, user?.id] });
    },
  });
}

/**
 * Hook to insert a new score.
 */
export function useAddScore(semesterId) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (scoreData) => api.createScore(user.id, scoreData),
    onSuccess: () => {
      // Clean out both caches sequentially to force a dynamic dashboard recalculation
      queryClient.invalidateQueries({ queryKey: ['semester', semesterId, user?.id] });
      queryClient.invalidateQueries({ queryKey: ['semesters', user?.id] });
    },
  });
}

/**
 * Hook to delete a score.
 */
export function useDeleteScore(semesterId) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (scoreId) => api.deleteScore(user.id, scoreId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['semester', semesterId, user?.id] });
      queryClient.invalidateQueries({ queryKey: ['semesters', user?.id] });
    },
  });
}