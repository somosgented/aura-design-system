"use client";

import * as React from "react";
import { useId, useRef } from "react";
import {
  Combobox,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxClear,
  ComboboxPortal,
  ComboboxPositioner,
  ComboboxPopup,
  ComboboxList,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxEmpty,
} from "@/components/ui/Combobox";
import { Cross2Icon, ChevronDownIcon, CheckIcon } from "@radix-ui/react-icons";
import { useComposedRefs } from "@/utils/compose-refs";
import { cn } from "@/utils/class-names";

export interface ComboboxOption {
  label: string;
  value: string;
}

export interface ComboboxSingleProps {
  options: ComboboxOption[];
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  name?: string;
  id?: string;
  container?: React.RefObject<HTMLElement> | null;
}

export const ComboboxSingle = React.forwardRef<
  HTMLDivElement,
  ComboboxSingleProps
>(
  (
    {
      options,
      defaultValue,
      value: controlledValue,
      onChange,
      onBlur,
      placeholder = "Select an option",
      disabled = false,
      className,
      name,
      id,
      container,
    },
    forwardedRef,
  ) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const composedRef = useComposedRefs(containerRef, forwardedRef);
    const generatedId = useId();
    const inputId = id || generatedId;
    const isControlled = controlledValue !== undefined;

    const currentValue = isControlled ? controlledValue : defaultValue;

    const selectedOption: ComboboxOption | undefined = React.useMemo(() => {
      return currentValue
        ? options.find((opt) => opt.value === currentValue)
        : undefined;
    }, [options, currentValue]);

    const handleValueChange = (newValue: ComboboxOption | null) => {
      if (onChange) {
        const newValueString = newValue ? newValue.value : "";
        onChange(newValueString);
      }
    };

    return (
      <div ref={composedRef} className={cn("relative", className)}>
        <Combobox
          items={options}
          value={isControlled ? selectedOption : undefined}
          onValueChange={handleValueChange}
          disabled={disabled}
        >
          <div className="relative flex flex-col gap-0.5">
            <div className="relative flex items-center gap-0.5">
              <ComboboxInput
                id={inputId}
                placeholder={placeholder}
                onBlur={onBlur}
                name={name}
              />
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center justify-center gap-0.5">
                <ComboboxClear aria-label="Clear selection">
                  <Cross2Icon className="icon" />
                </ComboboxClear>
                <ComboboxTrigger aria-label="Open popup">
                  <ChevronDownIcon className="icon" />
                </ComboboxTrigger>
              </div>
            </div>
          </div>

          <ComboboxPortal container={container ?? undefined}>
            <ComboboxPositioner sideOffset={4} anchor={containerRef}>
              <ComboboxPopup>
                <ComboboxEmpty>No options found.</ComboboxEmpty>
                <ComboboxList>
                  {(option: ComboboxOption) => (
                    <ComboboxItem key={option.value} value={option}>
                      <div className="flex items-center gap-0.5">
                        <span className="flex-1">{option.label}</span>
                      </div>
                      <ComboboxItemIndicator>
                        <CheckIcon className="icon" />
                      </ComboboxItemIndicator>
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxPopup>
            </ComboboxPositioner>
          </ComboboxPortal>
        </Combobox>
      </div>
    );
  },
);

ComboboxSingle.displayName = "ComboboxSingle";
