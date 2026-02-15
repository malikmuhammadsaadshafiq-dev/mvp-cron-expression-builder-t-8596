"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface CronBuilderProps {
  value: string;
  onChange: (value: string) => void;
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function CronBuilder({ value, onChange }: CronBuilderProps) {
  const [activeTab, setActiveTab] = useState<"minutes" | "hours" | "days" | "months" | "weekdays">("minutes");
  
  const parts = value.split(" ");
  const [minute, hour, day, month, weekday] = parts.length === 5 ? parts : ["*", "*", "*", "*", "*"];

  const toggleValue = (current: string, val: string) => {
    const values = current === "*" ? [] : current.split(",").filter(Boolean);
    if (values.includes(val)) {
      const newValues = values.filter(v => v !== val);
      return newValues.length === 0 ? "*" : newValues.join(",");
    } else {
      return [...values, val].sort((a, b) => parseInt(a) - parseInt(b)).join(",");
    }
  };

  const renderGrid = () => {
    switch (activeTab) {
      case "minutes":
        return (
          <div className="grid grid-cols-6 gap-1 sm:gap-2">
            {Array.from({ length: 60 }, (_, i) => {
              const val = i.toString();
              const isSelected = minute !== "*" && minute.split(",").includes(val);
              return (
                <button
                  key={i}
                  onClick={() => onChange(`${toggleValue(minute, val)} ${hour} ${day} ${month} ${weekday}`)}
                  className={cn(
                    "h-8 sm:h-10 border-2 border-black font-mono text-xs sm:text-sm transition-all",
                    isSelected 
                      ? "bg-[#FF6B6B] text-white shadow-[2px_2px_0_0_#000]" 
                      : "bg-white hover:bg-gray-100 dark:bg-[#1a1a1a] dark:hover:bg-[#2a2a2a]"
                  )}
                >
                  {i.toString().padStart(2, "0")}
                </button>
              );
            })}
          </div>
        );
      case "hours":
        return (
          <div className="grid grid-cols-6 gap-1 sm:gap-2">
            {Array.from({ length: 24 }, (_, i) => {
              const val = i.toString();
              const isSelected = hour !== "*" && hour.split(",").includes(val);
              return (
                <button
                  key={i}
                  onClick={() => onChange(`${minute} ${toggleValue(hour, val)} ${day} ${month} ${weekday}`)}
                  className={cn(
                    "h-8 sm:h-10 border-2 border-black font-mono text-xs sm:text-sm transition-all",
                    isSelected 
                      ? "bg-[#FF6B6B] text-white shadow-[2px_2px_0_0_#000]" 
                      : "bg-white hover:bg-gray-100 dark:bg-[#1a1a1a] dark:hover:bg-[#2a2a2a]"
                  )}
                >
                  {i.toString().padStart(2, "0")}
                </button>
              );
            })}
          </div>
        );
      case "days":
        return (
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {Array.from({ length: 31 }, (_, i) => {
              const val = (i + 1).toString();
              const isSelected = day !== "*" && day.split(",").includes(val);
              return (
                <button
                  key={i}
                  onClick={() => onChange(`${minute} ${hour} ${toggleValue(day, val)} ${month} ${weekday}`)}
                  className={cn(
                    "h-8 sm:h-10 border-2 border-black font-mono text-xs sm:text-sm transition-all",
                    isSelected 
                      ? "bg-[#FF6B6B] text-white shadow-[2px_2px_0_0_#000]" 
                      : "bg-white hover:bg-gray-100 dark:bg-[#1a1a1a] dark:hover:bg-[#2a2a2a]"
                  )}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        );
      case "months":
        return (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-1 sm:gap-2">
            {MONTHS.map((m, i) => {
              const val = (i + 1).toString();
              const isSelected = month !== "*" && month.split(",").includes(val);
              return (
                <button
                  key={i}
                  onClick={() => onChange(`${minute} ${hour} ${day} ${toggleValue(month, val)} ${weekday}`)}
                  className={cn(
                    "h-10 sm:h-12 border-2 border-black font-bold text-xs sm:text-sm transition-all",
                    isSelected 
                      ? "bg-[#FF6B6B] text-white shadow-[2px_2px_0_0_#000]" 
                      : "bg-white hover:bg-gray-100 dark:bg-[#1a1a1a] dark:hover:bg-[#2a2a2a]"
                  )}
                >
                  {m}
                </button>
              );
            })}
          </div>
        );
      case "weekdays":
        return (
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {DAYS.map((d, i) => {
              const val = i.toString();
              const isSelected = weekday !== "*" && weekday.split(",").includes(val);
              return (
                <button
                  key={i}
                  onClick={() => onChange(`${minute} ${hour} ${day} ${month} ${toggleValue(weekday, val)}`)}
                  className={cn(
                    "h-10 sm:h-12 border-2 border-black font-bold text-xs sm:text-sm transition-all",
                    isSelected 
                      ? "bg-[#FF6B6B] text-white shadow-[2px_2px_0_0_#000]" 
                      : "bg-white hover:bg-gray-100 dark:bg-[#1a1a1a] dark:hover:bg-[#2a2a2a]"
                  )}
                >
                  {d}
                </button>
              );
            })}
          </div>
        );
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-1 sm:gap-2 overflow-x-auto pb-2">
        {(["minutes", "hours", "days", "months", "weekdays"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-3 sm:px-4 py-2 border-2 border-black font-bold uppercase text-xs whitespace-nowrap transition-all",
              activeTab === tab 
                ? "bg-[#FF6B6B] text-white shadow-[2px_2px_0_0_#000]" 
                : "bg-gray-100 hover:bg-gray-200 dark:bg-[#1a1a1a] dark:hover:bg-[#2a2a2a]"
            )}
          >
            {tab}
          </button>
        ))}
      </div>
      
      <div className="bg-white dark:bg-[#1a1a1a] border-2 border-black p-2 sm:p-4">
        {renderGrid()}
      </div>
      
      <div className="bg-gray-100 dark:bg-[#1a1a1a] border-2 border-black p-3 sm:p-4 font-mono text-sm sm:text-base text-center tracking-wider">
        {value}
      </div>
    </div>
  );
}