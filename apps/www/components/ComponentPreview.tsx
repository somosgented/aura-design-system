"use client";

import * as React from "react";
import { Registry, type RegistryName } from "@/components/demos";
import {
  ReloadIcon
} from "@radix-ui/react-icons";

import { cn } from "@/utils/class-names";

interface ComponentPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  name: RegistryName;
  align?: "center" | "start" | "end";
  description?: string;
  hideCode?: boolean;
}

export function ComponentPreview({
  name,
  children,
  className,
  align = "center",
  description,
  hideCode = false,
  ...props
}: ComponentPreviewProps) {
  const Codes = React.Children.toArray(children) as React.ReactElement[];
  const Code = Codes[0];

  const Preview = React.useMemo(() => {
    const Component = Registry[name]?.component;

    if (!Component) {
      return (
        <p className="text-sm text-gray-11">
          Component{" "}
          <code className="relative rounded bg-gray-3 px-0.5 py-0.5 font-mono text-sm">
            {name}
          </code>{" "}
          not found in registry.
        </p>
      );
    }

    return <Component />;
  }, [name]);

  return (
    <div
      aria-label={description}
      data-slot="preview-container"
      className={cn(
        "group relative flex flex-col not-prose overflow-hidden",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "preview flex min-h-35 w-full p-2 border border-gray-a6 rounded-lg",
          name === "sidebar-demo"
            ? "items-stretch"
            : {
                "justify-center items-center": align === "center",
                "justify-center items-start": align === "start",
                "justify-center items-end": align === "end",
              }
        )}
      >
        <div
          className={cn(
            "w-full min-h-32",
            name === "sidebar-demo" && "translate-z-0 overflow-hidden rounded-md"
          )}
        >
          <React.Suspense
            fallback={
              <div className="flex w-full items-center justify-center gap-0.5 text-sm text-gray-11">
                <ReloadIcon className="icon animate-spin" />
                Loading...
              </div>
            }
          >
            {Preview}
          </React.Suspense>
        </div>
      </div>
      <div className="flex flex-col space-y-4 -mt-2">
        <div className="w-full rounded-md [&_pre]:my-0 [&_pre]:max-h-27 [&_pre]:overflow-auto ">
          {!hideCode && Code}
        </div>
      </div>
    </div>
  );
}
