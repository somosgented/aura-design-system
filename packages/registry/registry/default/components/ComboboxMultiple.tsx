"use client";

import * as React from "react";
import { useId, useRef } from "react";
import {
  Combobox,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxValue,
  ComboboxPortal,
  ComboboxPositioner,
  ComboboxPopup,
  ComboboxList,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxEmpty,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipRemove,
} from "@/components/ui/Combobox";
import { ChevronDownIcon, Cross2Icon, CheckIcon } from "@radix-ui/react-icons";
import { useComposedRefs } from "@/utils/compose-refs";
import { cn } from "@/utils/class-names";

export interface ComboboxOption {
  label: string;
  value: string;
}

export interface ComboboxMultipleProps {
  options: ComboboxOption[];
  defaultValue?: string[];
  value?: string[];
  onChange?: (value: string[]) => void;
  onBlur?: () => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  name?: string;
  id?: string;
  container?: React.RefObject<HTMLElement> | null;
}

export const ComboboxMultiple = React.forwardRef<
  HTMLDivElement,
  ComboboxMultipleProps
>(
  (
    {
      options,
      defaultValue = [],
      value: controlledValue,
      onChange,
      onBlur,
      placeholder = "Select one or more options",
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

    const selectedOptions: ComboboxOption[] = React.useMemo(() => {
      if (!Array.isArray(currentValue) || currentValue.length === 0) {
        return [];
      }
      return options.filter((opt) => currentValue.includes(opt.value));
    }, [options, currentValue]);

    const handleValueChange = (newValue: ComboboxOption[]) => {
      if (onChange) {
        const stringValues = newValue.map((item) => item.value);
        onChange(stringValues);
      }
    };

    return (
      <div ref={composedRef} className={cn("relative", className)}>
        <Combobox
          items={options}
          multiple
          value={isControlled ? selectedOptions : undefined}
          onValueChange={handleValueChange}
          disabled={disabled}
        >
          <div className="relative w-full flex flex-col gap-0.5">
            <ComboboxChips onBlur={onBlur}>
              <ComboboxValue>
                {(valueItems: ComboboxOption[]) => (
                  <React.Fragment>
                    {valueItems.map((option) => (
                      <ComboboxChip
                        key={option.value}
                        aria-label={option.value}
                      >
                        {option.label}
                        <ComboboxChipRemove aria-label="Remove">
                          <Cross2Icon className="icon" />
                        </ComboboxChipRemove>
                      </ComboboxChip>
                    ))}
                    <ComboboxInput
                      id={inputId}
                      name={name}
                      placeholder={valueItems.length > 0 ? "" : placeholder}
                      className="min-w-12 flex-1 h-4"
                    />
                  </React.Fragment>
                )}
              </ComboboxValue>
            </ComboboxChips>
            {currentValue.length === 0 && (
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center justify-center gap-0.5">
                <ComboboxTrigger aria-label="Open popup">
                  <ChevronDownIcon className="icon" />
                </ComboboxTrigger>
              </div>
            )}
          </div>

          <ComboboxPortal container={container ?? undefined}>
            <ComboboxPositioner sideOffset={4} anchor={containerRef}>
              <ComboboxPopup>
                <ComboboxEmpty>No options found.</ComboboxEmpty>
                <ComboboxList>
                  {(option: ComboboxOption) => (
                    <ComboboxItem key={option.value} value={option}>
                      <span className="flex-1">{option.label}</span>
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

ComboboxMultiple.displayName = "ComboboxMultiple";
