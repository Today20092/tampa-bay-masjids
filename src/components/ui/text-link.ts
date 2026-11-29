import { cva } from "class-variance-authority";

/** A supporting link in running text: underlined, in the primary colour. */
export const textLinkVariants = cva("text-primary underline", {
  defaultVariants: { size: "default" },
  variants: {
    size: {
      default: "font-semibold",
      // A 44px tap target on its own line.
      touch: "inline-flex min-h-11 items-center font-semibold",
    },
  },
});
