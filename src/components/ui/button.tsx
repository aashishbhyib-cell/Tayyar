import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const styles = cva("inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 font-semibold focus-visible:outline-3 focus-visible:outline-marigold disabled:opacity-50", {
  variants: { variant: { primary: "bg-green text-white", outline: "border-2 border-green text-green bg-white" } },
  defaultVariants: { variant: "primary" },
});

export function Button({ className, variant, ...props }: ComponentProps<"button"> & VariantProps<typeof styles>) {
  return <button className={cn(styles({ variant }), className)} {...props} />;
}
