"use client";

import { type ReactElement, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon, CopyIcon } from "@radix-ui/react-icons";

import { Button } from "@/components/ui/Button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/Dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";

const projects = [
  {
    command: "init",
    label: "New app",
    task: "Create a new Next.js app with Aura",
  },
  {
    command: "setup",
    label: "Existing app",
    task: "Set up Aura in this existing Next.js app",
  },
];

function SetupPrompt({ command, task }: (typeof projects)[number]) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const prompt = `${task} using:

pnpm dlx @aura-design/cli@latest ${command}

In the app directory, read DESIGN.md and .agents/rules, then install the Aura button:

pnpm dlx shadcn@latest add @aura/button

Use Button from "@/components/ui/Button" to add a link to the Aura docs at https://auradesignsystem.com/docs. Keep the existing page content and verify keyboard navigation.`;

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="flex flex-col gap-1 pt-1">
      <pre
        tabIndex={0}
        className="max-h-16 sm:max-h-24 select-all overflow-auto rounded-sm border border-gray-6 bg-gray-2 p-1 font-mono text-sm whitespace-pre-wrap wrap-anywhere"
      >
        {prompt}
      </pre>
      {status === "failed" && (
        <p role="alert" className="text-sm text-gray-11">
          Clipboard unavailable. Select the prompt above to copy it manually.
        </p>
      )}
      <div className="flex flex-col-reverse items-center justify-between gap-1 sm:flex-row">
        <DialogClose asChild>
          <Link
            href="/docs/quick-start"
            className="inline-flex items-center gap-0.5 text-accent-11 hover:underline"
          >
            Read the full guide <ArrowRightIcon className="icon" aria-hidden />
          </Link>
        </DialogClose>
        <Button onClick={copyPrompt}>
          {status === "copied" ? (
            <CheckIcon className="icon" aria-hidden />
          ) : (
            <CopyIcon className="icon" aria-hidden />
          )}
          <span aria-live="polite">
            {status === "copied" ? "Copied" : "Copy prompt"}
          </span>
        </Button>
      </div>
    </div>
  );
}

export function QuickStart({ children }: { children: ReactElement }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle asChild>
            <h2 className="h3">Quick start</h2>
          </DialogTitle>
          <DialogDescription asChild>
            <p className="p my-1 text-gray-11">
              Choose your Next.js project and paste the prompt into your coding
              agent.
            </p>
          </DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="init">
          <TabsList aria-label="Next.js project">
            {projects.map(({ command, label }) => (
              <TabsTrigger key={command} value={command}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
          {projects.map((project) => (
            <TabsContent key={project.command} value={project.command}>
              <SetupPrompt {...project} />
            </TabsContent>
          ))}
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
