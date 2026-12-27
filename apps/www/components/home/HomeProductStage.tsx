"use client";

import { useState } from "react";
import { BookmarkFilledIcon, BookmarkIcon } from "@radix-ui/react-icons";

import { Button } from "@/components/ui/Button";
import { CodeBlockCopyButton } from "@/components/ui/CodeBlock";
import { Switch } from "@/components/ui/Switch";

const variants = ["fill", "pill", "link"] as const;

export default function HomeProductStage() {
  const [variant, setVariant] = useState<(typeof variants)[number]>("fill");
  const [showIcon, setShowIcon] = useState(true);
  const [saved, setSaved] = useState(false);
  const SaveIcon = saved ? BookmarkFilledIcon : BookmarkIcon;
  const label = saved ? "Saved" : "Save";
  const iconName = saved ? "BookmarkFilledIcon" : "BookmarkIcon";
  const snippet = [
    `<Button variant="${variant}">`,
    ...(showIcon ? [`  <${iconName} className="icon" aria-hidden />`] : []),
    `  ${label}`,
    "</Button>",
  ].join("\n");

  return (
    <div className="flex min-w-0 flex-1 flex-col border border-gray-6">
      <div className="flex flex-wrap items-center justify-between gap-1 border-b border-gray-6 px-1 py-0.5 sm:px-1.5">
        <div role="group" aria-label="Button variant" className="flex">
          {variants.map((value) => (
            <Button
              key={value}
              size="sm"
              variant="menu"
              aria-pressed={value === variant}
              onClick={() => setVariant(value)}
            >
              <span
                className={
                  value === variant
                    ? "font-mono text-accent-11 underline underline-offset-4"
                    : "font-mono text-gray-11"
                }
              >
                {value}
              </span>
            </Button>
          ))}
        </div>
        <label className="flex cursor-pointer items-center gap-0.5 text-sm">
          <Switch checked={showIcon} onCheckedChange={setShowIcon} />
          Show icon
        </label>
      </div>
      <div className="home-preview flex min-h-10 flex-1 items-center justify-center p-2">
        <Button
          variant={variant}
          aria-pressed={saved}
          onClick={() => setSaved(!saved)}
        >
          {showIcon && <SaveIcon className="icon" aria-hidden />}
          {label}
        </Button>
      </div>
      <div className="flex items-start justify-between gap-0.5 border-t border-gray-6 bg-gray-2 p-1 sm:p-1.5">
        <pre className="min-h-6 min-w-0 font-mono text-sm leading-relaxed whitespace-pre-wrap wrap-anywhere text-accent-11">
          <code>{snippet}</code>
        </pre>
        <CodeBlockCopyButton className="shrink-0" value={snippet} />
      </div>
    </div>
  );
}
