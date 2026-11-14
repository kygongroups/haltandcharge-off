import React from "react";
import { CircleCheck, CircleAlert, CircleHelp } from "lucide-react";

const STATUS = {
  good: { Icon: CircleCheck, icon: "text-brand", pill: "bg-brand-light text-brand-dark", word: "Looks good" },
  check: { Icon: CircleAlert, icon: "text-amber-600 dark:text-amber-400", pill: "bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-300", word: "To check" },
  unknown: { Icon: CircleHelp, icon: "text-fg-subtle", pill: "bg-soft text-fg-muted", word: "Need info" },
};

// The status checklist from assessSite(), shown by the homepage checker and the enquiry form.
export default function FitChecks({ checks }) {
  return (
    <ul className="space-y-4">
      {checks.map((c) => {
        const s = STATUS[c.status];
        return (
          <li key={c.key} className="flex items-start gap-3" data-testid={`fit-check-${c.key}`}>
            <s.Icon className={`w-6 h-6 mt-0.5 flex-shrink-0 ${s.icon}`} aria-hidden />
            <div>
              <p className="flex flex-wrap items-center gap-2 font-medium text-fg">
                {c.label}
                <span className={`text-sm font-medium px-2 py-0.5 rounded-full ${s.pill}`}>{s.word}</span>
              </p>
              <p className="mt-1 text-[15px] text-fg-muted leading-relaxed">{c.text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
