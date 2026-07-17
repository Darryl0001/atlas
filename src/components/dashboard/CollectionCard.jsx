import React from "react";
import { Link } from "react-router";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { GraduationCap, MoreVertical, Trash2, ArrowRight } from "lucide-react";

export default function CollectionCard({ collection, onDelete }) {
  return (
    <div className="group relative flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-all hover:border-zinc-300 hover:shadow-xs w-full min-w-0">
      
      {/* 1. Card Top: Identity Details */}
      <div className="space-y-3 text-left">
        {/* Fixed layout flow: title takes all remaining space, trigger stays rigid */}
        <div className="flex items-start gap-3 min-w-0 w-full">
          <Link
            to={`/collection/${collection.id}`}
            className="font-medium tracking-tight text-zinc-950 hover:text-zinc-700 text-md transition-colors truncate block flex-1 min-w-0"
            title={collection.name} // Native tooltip on hover if text is cut off
          >
            {collection.name}
          </Link>

          {/* Quick Context Actions Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-50 hover:text-zinc-700 outline-none transition-colors cursor-pointer shrink-0">
              <MoreVertical className="size-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-36 border-zinc-200 bg-white shadow-md rounded-lg p-1 mt-0.5">
              <DropdownMenuItem
                onClick={() => onDelete(collection.id)}
                className="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs font-medium text-red-600 cursor-pointer outline-none focus:bg-red-50 focus:text-red-700"
              >
                <Trash2 className="size-3.5" />
                Delete Space
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* 2. Card Bottom: Context & Navigation Actions */}
      {/* Handled extreme narrow widths via flex-wrap and gap utility overrides */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3.5 text-xs font-normal text-zinc-400 select-none">
        <div className="flex items-center gap-3.5 min-w-0">
          <span className="flex items-center gap-1.5 text-zinc-500 text-[11px] truncate">
            <GraduationCap className="size-3.5 shrink-0 text-zinc-400" />
            <span className="truncate">
              {collection.subjectsCount || 0} {collection.subjectsCount === 1 ? "Subject" : "Subjects"}
            </span>
          </span>
        </div>

        {/* Minimal Forward Navigation Cue */}
        <Link
          to={`/collection/${collection.id}`}
          className="inline-flex items-center gap-1 font-medium text-zinc-500 hover:text-zinc-950 transition-colors group/link text-[11px] shrink-0 ml-auto"
        >
          Open
          <ArrowRight className="size-3 transition-transform group-hover/link:translate-x-0.5" />
        </Link>
      </div>
      
    </div>
  );
}