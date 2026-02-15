"use client";

import { Play, Pause, Trash2, Copy, Clock } from "lucide-react";
import { cn, getRelativeTime } from "@/lib/utils";

interface CronJob {
  id: string;
  name: string;
  expression: string;
  description: string;
  createdAt: string;
  lastRun: string | null;
  nextRun: string;
  status: "active" | "paused";
  executionCount: number;
}

interface CronJobCardProps {
  job: CronJob;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  isDeleting?: boolean;
}

export function CronJobCard({ job, onToggle, onDelete, onDuplicate, isDeleting }: CronJobCardProps) {
  return (
    <div className={cn(
      "bg-white dark:bg-[#2a2a2a] border-4 border-black shadow-[8px_8px_0_0_#000] p-4 transition-all duration-150",
      isDeleting && "opacity-0 scale-95"
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-lg leading-tight truncate">{job.name}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">{job.description}</p>
        </div>
        <div className={cn(
          "px-2 py-1 text-xs font-bold uppercase border-2 border-black ml-2 shrink-0",
          job.status === "active" ? "bg-green-400 text-black" : "bg-gray-300 text-black"
        )}>
          {job.status}
        </div>
      </div>
      
      <div className="bg-gray-100 dark:bg-[#1a1a1a] border-2 border-black p-2 font-mono text-sm mb-3 overflow-x-auto">
        <code>{job.expression}</code>
      </div>
      
      <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 mb-3 font-variant-numeric">
        <Clock className="w-3 h-3 shrink-0" />
        <span>Next: {getRelativeTime(new Date(job.nextRun))}</span>
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={() => onToggle(job.id)}
          className={cn(
            "flex-1 border-2 border-black font-bold uppercase text-xs py-2 px-3 transition-all hover:translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:shadow-none",
            job.status === "active" 
              ? "bg-yellow-400 shadow-[2px_2px_0_0_#000]" 
              : "bg-green-400 shadow-[2px_2px_0_0_#000]"
          )}
        >
          {job.status === "active" ? "Pause" : "Activate"}
        </button>
        <button
          onClick={() => onDuplicate(job.id)}
          className="border-2 border-black bg-gray-200 hover:bg-gray-300 font-bold uppercase text-xs py-2 px-3 transition-all hover:translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 shadow-[2px_2px_0_0_#000] active:shadow-none"
          aria-label="Duplicate job"
        >
          <Copy className="w-3 h-3" />
        </button>
        <button
          onClick={() => onDelete(job.id)}
          className="border-2 border-black bg-[#FF6B6B] hover:bg-red-500 text-white font-bold uppercase text-xs py-2 px-3 transition-all hover:translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 shadow-[2px_2px_0_0_#000] active:shadow-none"
          aria-label="Delete job"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}