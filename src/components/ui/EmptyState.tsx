import React from "react";
import { SearchX } from "lucide-react";

export default function EmptyState({ title, text, action, Icon = SearchX }: { title: string; text?: string; action?: React.ReactNode; Icon?: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-ink-muted ring-8 ring-gray-50">
        <Icon className="h-5 w-5" />
      </span>
      <div className="mt-4 text-[15px] font-semibold text-ink">{title}</div>
      {text && <p className="mt-1 max-w-sm text-[13.5px] text-ink-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
