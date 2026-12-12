import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { GlassLayer, type GlassMaterial } from "@/components/liquid-glass/glass-layer"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "glass-primary bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "glass-control hover:text-accent-foreground hover:brightness-[1.03]",
        secondary:
          "glass-control text-secondary-foreground hover:brightness-[1.03]",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",

        orange:
        "border border-input  hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3.5",
        lg: "h-11 px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

// Filled, outline and secondary buttons are real liquid glass: the kit's
// GlassLayer (WebGL2) draws over the element once it is ready, and the classes
// above stay as the look before that and without WebGL2. Ghost, link and
// destructive buttons are plain.
const GLASS_MATERIAL: Partial<Record<string, GlassMaterial>> = {
  default: "tinted",
  outline: "clear",
  secondary: "clear",
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const classes = cn(buttonVariants({ variant, size, className }));
    const material = GLASS_MATERIAL[variant ?? "default"];

    if (!material) {
      const Comp = asChild ? Slot : "button";
      return (
        <Comp className={classes} ref={ref} {...props}>
          {children}
        </Comp>
      );
    }

    // The glass layer must be the host's first child.
    if (asChild && React.isValidElement<{ children?: React.ReactNode }>(children)) {
      return (
        <Slot className={classes} ref={ref} data-glass-host="" {...props}>
          {React.cloneElement(
            children,
            undefined,
            <GlassLayer material={material} />,
            children.props.children
          )}
        </Slot>
      );
    }

    return (
      <button className={classes} ref={ref} data-glass-host="" {...props}>
        <GlassLayer material={material} />
        {children}
      </button>
    );
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
