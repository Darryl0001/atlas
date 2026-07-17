import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";

export default function CreateCollectionForm({ onCancel, onSubmit }) {
  const [newSpaceName, setNewSpaceName] = useState("");
  const maxLength = 40;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newSpaceName.trim()) return;
    onSubmit(newSpaceName.trim());
    setNewSpaceName("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      
      {/* Header Block */}
      <DialogHeader className="text-left space-y-1">
        <DialogTitle className="text-base font-medium tracking-tight text-zinc-950">
          Create Collection
        </DialogTitle>
        <DialogDescription className="text-zinc-500 text-xs leading-normal font-normal">
          Provide a descriptor name for your tracking collection workspace
        </DialogDescription>
      </DialogHeader>

      {/* Input Field Control Block styled exactly like the reference */}
      <div className="space-y-2 text-left">
        <label 
          htmlFor="collection-name" 
          className="text-sm font-medium tracking-tight text-zinc-950 block px-0.5"
        >
          Collection Name
        </label>
        
        {/* Absolute Wrapper to hold the inner interactive accent elements */}
        <div className="relative flex items-center">
          <Input
            id="collection-name"
            placeholder="e.g. First Year - 1st Sem"
            value={newSpaceName}
            onChange={(e) => setNewSpaceName(e.target.value)}
            autoFocus
            maxLength={maxLength}
          />
          
          {/* Subtle contextual metadata aligned where the visibility eye sits */}
          <span className="absolute right-3.5 text-[10px] font-medium font-mono text-zinc-400 select-none pointer-events-none">
            {newSpaceName.length}/{maxLength}
          </span>
        </div>
      </div>

      {/* Structured Minimalist Actions Row */}
      <DialogFooter className="flex flex-row items-center justify-end ">
        <Button 
          type="button" 
          variant="ghost" 
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button 
          type="submit" 
          disabled={!newSpaceName.trim()}
        >
          Create Collection
        </Button>
      </DialogFooter>

    </form>
  );
}