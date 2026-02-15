"use client";

import { useMemo } from "react";
import { formatDate, getRelativeTime, parseCronExpression } from "@/lib/utils";
import { Clock } from "lucide-react";

interface ExecutionTimelineProps {
  expression: string;
}

export function ExecutionTimeline({ expression }: ExecutionTimelineProps) {
  const nextRuns = useMemo(() => {
    return parseCronExpression(expression);
  }, [expression]);

  return (
    <div className="bg-white dark:bg-[#2a2a2a] border-4 border-black shadow-[8px_8px_0_0_#000] p-4 sm:p-6">
      <h3 className="font-bold text-base sm:text-lg mb-4 flex items-center gap-2">
        <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
        Next 10 Executions
      </h3>
      
      <div className="space-y-2 sm:space-y-3 max-h-[400px] overflow-y-auto pr-2">
        {nextRuns.map((date, i) => (
          <div 
            key={i} 
            className="flex items-center justify-between p-2 sm:p-3 border-2 border-black bg-gray-50 dark:bg-[#1a1a1a]"
          >
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <span className="bg-[#FF6B6B] text-white font-bold w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs border-2 border-black shrink-0">
                {i + 1}
              </span>
              <span className="font-mono text-xs sm:text-sm truncate">{formatDate(date)}</span>
            </div>
            <span className="text-xs font-bold text-gray-600 dark:text-gray-400 shrink-0 ml-2 font-variant-numeric">
              {getRelativeTime(date)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}