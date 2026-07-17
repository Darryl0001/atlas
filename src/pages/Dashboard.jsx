import React, { useState } from "react";
import { useSemesters, useCreateSemester, useDeleteSemester } from "../hooks/useGradingQueries";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { GraduationCap, Loader2 } from "lucide-react";
import { toast } from "sonner";

// Shadcn UI Alert Dialog Imports
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import WelcomeBanner from "../components/dashboard/WelcomeBanner";
import CreateCollectionForm from "../components/dashboard/CreateCollectionForm";
import CollectionCard from "../components/dashboard/CollectionCard";

export default function Dashboard() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Track targeted workspace row state for deletion
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { data: semesters = [], isLoading, isError, error } = useSemesters();
  const createSemesterMutation = useCreateSemester();
  const deleteSemesterMutation = useDeleteSemester();

  const formattedCollections = semesters.map((sem) => {
    const subjects = sem.subjects || [];
    const validGrades = subjects.filter(s => s.final_grade_point !== null && s.final_grade_point > 0);
    
    let computedGwa = "0.00";
    if (validGrades.length > 0) {
      const totalWeightedGrades = validGrades.reduce((sum, s) => sum + (s.final_grade_point * (s.units || 0)), 0);
      const totalUnits = validGrades.reduce((sum, s) => sum + (s.units || 0), 0);
      computedGwa = totalUnits > 0 ? (totalWeightedGrades / totalUnits).toFixed(2) : "0.00";
    }

    const timeString = sem.created_at 
      ? new Date(sem.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
      : "Just now";

    return {
      id: sem.id,
      name: sem.name,
      gwa: computedGwa,
      subjectsCount: subjects.length,
      updatedAt: timeString,
    };
  });

  const handleCreateCollectionSubmit = (collectionName) => {
    const creationPromise = createSemesterMutation.mutateAsync(collectionName);

    toast.promise(creationPromise, {
      loading: "Creating collection...",
      success: () => {
        setIsDialogOpen(false);
        return `"${collectionName}" workspace built successfully.`;
      },
      error: (err) => `Failed to build space: ${err.message || "Network Error"}`
    });
  };

  // Triggers final database call after user confirms via the dialog modal
  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    const { id, name } = deleteTarget;
    setDeleteTarget(null); // Instantly drop tracking pointer to close modal

    const actionId = toast.loading("Purging records...");
    
    try {
      await deleteSemesterMutation.mutateAsync(id);
      toast.success(`"${name}" has been permanently purged.`, { id: actionId });
    } catch (err) {
      toast.error(`Purge rejected: ${err.message}`, { id: actionId });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50/50">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="size-5 animate-spin text-zinc-400" />
          <p className="text-xs font-medium text-zinc-400">Loading your workspace...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50/50 p-4">
        <div className="max-w-md text-center p-6 bg-white border border-zinc-200 rounded-xl space-y-2">
          <p className="text-sm font-semibold text-red-600">Failed to sync database records</p>
          <p className="text-xs text-zinc-500">{error?.message || "An unexpected network disruption occurred."}</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50/50 py-8 animate-in fade-in duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        <WelcomeBanner totalCollections={formattedCollections.length} />

        <div className="flex items-center justify-between border-b border-zinc-200/60 pb-4">
          <div className="text-left">
            <h2 className="text-base font-medium tracking-tight text-zinc-950">Your Collections</h2>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                variant="lime" 
                size="sm" 
                className="gap-2 cursor-pointer shadow-xs font-semibold text-xs"
                disabled={createSemesterMutation.isPending}
              >
                {createSemesterMutation.isPending ? (
                  <>
                    <Loader2 className="size-3 animate-spin" />
                    Creating...
                  </>
                ) : (
                  "+ New Collection"
                )}
              </Button>
            </DialogTrigger>

            <DialogContent 
              className="max-w-[400px] bg-white rounded-xl border border-zinc-200/80  outline-none gap-0 shadow-lg [&+div]:backdrop-blur-xs"
            >
              <CreateCollectionForm 
                onCancel={() => setIsDialogOpen(false)}
                onSubmit={handleCreateCollectionSubmit}
                isSubmitting={createSemesterMutation.isPending}
              />
            </DialogContent>
          </Dialog>
        </div>

        {formattedCollections.length === 0 ? (
          <div className="flex flex-col items-center justify-center border border-dashed border-zinc-200 bg-white rounded-xl p-12 text-center space-y-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-50 text-zinc-400 border border-zinc-200/60">
              <GraduationCap className="size-4.5" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-zinc-950">No collections found</p>
              <p className="text-[11px] text-zinc-400 max-w-xs">
                Get started by creating your first personalized tracking collection space above.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {formattedCollections.map((item) => (
              <CollectionCard 
                key={item.id} 
                collection={item} 
                // Set target state metadata to cleanly engage the modal overlay context
                onDelete={() => setDeleteTarget({ id: item.id, name: item.name })} 
              />
            ))}
          </div>
        )}

      </div>

      {/* Structured Safety Alert Dialog Layer */}
      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent className="max-w-[400px] bg-white border border-zinc-200 rounded-xl p-6 shadow-lg outline-none [&+div]:backdrop-blur-xs gap-0">
          <AlertDialogHeader className="text-left space-y-1">
            <AlertDialogTitle className="text-base font-semibold tracking-tight text-zinc-950">
              Delete Collection?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-500 text-xs leading-normal font-normal">
              Are you sure you want to delete <strong className="font-semibold text-zinc-950">"{deleteTarget?.name}"</strong>? 
              This action cannot be undone, and will permanently drop all underlying subjects, components, and scores.
            </AlertDialogDescription>
          </AlertDialogHeader>
          
          <AlertDialogFooter className="flex flex-row items-center justify-end gap-2 pt-5 sm:space-x-0">
            <AlertDialogCancel className="border border-zinc-200 bg-white hover:bg-zinc-50 text-xs font-medium h-9 px-4 rounded-xl text-zinc-700 transition-colors cursor-pointer mt-0">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleConfirmDelete}
              className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium h-9 px-4 rounded-xl transition-colors cursor-pointer shadow-xs"
            >
              Delete Permanently
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}