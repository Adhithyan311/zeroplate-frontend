import React from "react";
import { Inbox } from "lucide-react";
import Card from "./Card";
import Button from "./Button";

function EmptyStateCard({
  icon: Icon = Inbox,
  title = "No data found",
  description = "There are currently no items to display.",
  actionText,
  onAction,
}) {
  return (
    <Card className="bg-white border border-slate-200/80 shadow-xs rounded-3xl p-8 text-center">
      <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200/60 text-slate-400 flex items-center justify-center mx-auto mb-3">
        <Icon className="w-7 h-7 stroke-[1.5]" />
      </div>

      <h3 className="text-base font-extrabold text-slate-900 leading-tight">{title}</h3>
      <p className="text-xs text-slate-500 font-medium mt-1 max-w-sm mx-auto leading-relaxed">
        {description}
      </p>

      {actionText && onAction && (
        <div className="mt-4">
          <Button variant="primary" size="sm" onClick={onAction} className="bg-emerald-600 font-bold text-xs">
            {actionText}
          </Button>
        </div>
      )}
    </Card>
  );
}

export default EmptyStateCard;
