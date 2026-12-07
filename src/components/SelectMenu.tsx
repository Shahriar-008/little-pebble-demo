"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CaretDown, Check } from "@phosphor-icons/react";
import { SILK_EASE } from "./MotionPrimitives";

export type SelectOption = {
  value: string;
  label: string;
  sublabel?: string;
};

type Props = {
  id?: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  variant?: "pill" | "field";
  icon?: ReactNode;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  className?: string;
  align?: "left" | "right";
  menuMinWidth?: string;
};

/** Editorial dropdown menu replacing native OS selects across toolbars and forms. */
export function SelectMenu({
  id,
  name,
  value,
  onChange,
  options,
  variant = "field",
  icon,
  ariaLabel,
  ariaLabelledBy,
  className = "",
  align = "left",
  menuMinWidth,
}: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const active = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onTriggerKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const idx = options.findIndex((o) => o.value === value);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) setOpen(true);
      else onChange(options[(idx + 1) % options.length].value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) setOpen(true);
      else onChange(options[(idx - 1 + options.length) % options.length].value);
    }
  };

  const pill = variant === "pill";

  return (
    <div ref={root} className={`relative ${pill ? "inline-block" : "w-full"} ${className}`}>
      {name && <input type="hidden" name={name} value={active.value} />}
      <button
        ref={btn}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onTriggerKey}
        className={
          pill
            ? `inline-flex min-h-11 items-center gap-2 rounded-full border bg-white pl-3.5 pr-3 text-sm font-medium text-ink transition-[border-color,box-shadow] duration-200 ease-silk md:min-h-10 ${open ? "border-matcha ring-2 ring-matcha/15" : "border-line hover:border-ink/60"}`
            : `flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border bg-white px-3.5 py-2.5 text-left text-sm font-medium text-ink transition-[border-color,box-shadow] duration-200 ease-silk ${open ? "border-matcha ring-2 ring-matcha/15" : "border-line hover:border-ink/60"}`
        }
      >
        <span className="flex min-w-0 items-center gap-2">
          {icon && <span className="shrink-0 text-matcha" aria-hidden>{icon}</span>}
          <span className="truncate">{active.label}</span>
          {!pill && active.sublabel && <span className="hidden truncate font-normal text-muted sm:inline">· {active.sublabel.split(" · ")[0]}</span>}
        </span>
        <CaretDown
          size={15}
          weight="bold"
          aria-hidden
          className={`shrink-0 text-muted transition-transform duration-300 ease-silk ${open ? "rotate-180 text-matcha" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-label={ariaLabel ?? "Options"}
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: SILK_EASE }}
            className={`absolute ${align === "right" ? "right-0" : "left-0"} z-50 mt-2 rounded-2xl border border-line bg-white p-1.5 shadow-[0_22px_50px_-18px_rgb(28_23_20/0.28)] ${
              pill ? `w-max ${menuMinWidth ?? "min-w-[15rem]"} max-w-[calc(100vw-2.5rem)]` : "w-full min-w-full"
            }`}
          >
            {options.map((o) => {
              const selected = o.value === active.value;
              return (
                <li key={o.value} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(o.value);
                      setOpen(false);
                      btn.current?.focus();
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors duration-150 ease-silk ${
                      selected ? "bg-matcha/10 font-semibold text-matcha" : "text-ink hover:bg-surface"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate">{o.label}</span>
                      {o.sublabel && <span className="block truncate text-xs font-normal text-muted">{o.sublabel}</span>}
                    </span>
                    {selected && <Check size={15} weight="bold" className="shrink-0 text-matcha" aria-hidden />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
