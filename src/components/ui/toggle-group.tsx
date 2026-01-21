import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { toggleVariants } from "@/components/ui/toggle";

/**
 * Use the actual Radix component prop types to avoid mismatches
 * (this prevents "single" | "multiple" literal incompatibilities).
 */
type RadixRootProps = React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root>;
type RadixItemProps = React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item>;

/** Combine Radix props with our variant props */
type ToggleGroupProps = RadixRootProps & VariantProps<typeof toggleVariants>;
type ToggleGroupItemProps = RadixItemProps & VariantProps<typeof toggleVariants>;

/** Context to propagate variant/size */
const ToggleGroupContext = React.createContext<VariantProps<typeof toggleVariants>>({
  size: "default",
  variant: "default",
});

const ToggleGroup = React.forwardRef<React.ElementRef<typeof ToggleGroupPrimitive.Root>, ToggleGroupProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <ToggleGroupPrimitive.Root ref={ref} className={cn("flex items-center justify-center gap-1", className)} {...props}>
        <ToggleGroupContext.Provider value={{ variant, size }}>{children}</ToggleGroupContext.Provider>
      </ToggleGroupPrimitive.Root>
    );
  }
);

ToggleGroup.displayName = ToggleGroupPrimitive.Root.displayName ?? "ToggleGroup";

const ToggleGroupItem = React.forwardRef<React.ElementRef<typeof ToggleGroupPrimitive.Item>, ToggleGroupItemProps>(
  ({ className, children, variant, size, ...props }, ref) => {
    const context = React.useContext(ToggleGroupContext);

    return (
      <ToggleGroupPrimitive.Item
        ref={ref}
        className={cn(
          toggleVariants({
            variant: (context.variant as any) || variant,
            size: (context.size as any) || size,
          }),
          className,
        )}
        {...props}
      >
        {children}
      </ToggleGroupPrimitive.Item>
    );
  }
);

ToggleGroupItem.displayName = ToggleGroupPrimitive.Item.displayName ?? "ToggleGroupItem";

export { ToggleGroup, ToggleGroupItem };
