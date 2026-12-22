import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-label-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default:
          'border-primary/20 bg-primary/10 text-primary hover:bg-primary/15',
        secondary:
          'border-secondary/20 bg-secondary/10 text-secondary hover:bg-secondary/15',
        destructive:
          'border-destructive/20 bg-destructive/10 text-destructive hover:bg-destructive/15',
        outline: 'border-outline-variant text-foreground',
        // DESIGN.md: 10% tier tint, 1px tier border, full-saturation tier text
        verified:
          'border-verified-standard/30 bg-verified-standard/10 text-verified-standard',
        pending: 'border-secondary/20 bg-secondary/10 text-secondary',
        flagged:
          'border-verified-none/30 bg-verified-none/10 text-verified-none',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
