import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-full text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 disabled:opacity-60",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground disabled:opacity-60",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 disabled:opacity-60",
        ghost:
          "hover:bg-accent hover:text-accent-foreground text-black disabled:opacity-60",
        link: "text-primary underline-offset-4 hover:underline disabled:opacity-60",

        // 🔹 Custom for your app
        login:
          "bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-300 disabled:text-white/80",
        signup:
          "bg-green-600 text-white hover:bg-green-700 disabled:bg-green-300 disabled:text-white/80",
        feedback:
          "bg-amber-500 text-white hover:bg-amber-600 disabled:bg-amber-300 disabled:text-white/80",
        cta:
          "bg-violet-600 text-white hover:bg-violet-700 disabled:bg-violet-300 disabled:text-white/80",
      },
      size: {
        default: "h-10 px-4",
        sm: "h-9 px-3",
        lg: "h-11 px-8",
        xl: "h-12 px-10 text-base font-semibold", // for main buttons
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
