"use client";

import { useEffect } from "react";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
}

export function Toast({ message, type = "info", onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: CheckCircle,
    error: AlertCircle,
    info: Info,
  };

  const Icon = icons[type];

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-in">
      <div className="bg-white dark:bg-[#2a2a2a] border-4 border-black shadow-[8px_8px_0_0_#000] p-4 flex items-center gap-3 min-w-[300px]">
        <Icon className={cn("w-5 h-5", 
          type === "success" && "text-green-600",
          type === "error" && "text-red-600",
          type === "info" && "text-blue-600"
        )} />
        <span className="font-medium text-sm flex-1">{message}</span>
        <button 
          onClick={onClose}
          className="hover:bg-gray-100 dark:hover:bg-gray-800 p-1 rounded transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}