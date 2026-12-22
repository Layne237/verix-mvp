import {
  Shield,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
} from 'lucide-react'
import { getVerificationBadge } from '@/lib/ai/validators'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface ProofVerificationBadgeProps {
  score: number | null
  className?: string
}

// DESIGN.md: 10% tier tint, 1px solid tier border, full-saturation tier text,
// with a status icon for every tier.
const badgeConfig = {
  high: {
    label: 'Gold Verified',
    className: 'border-verified-high bg-verified-high/10 text-on-gold',
    icon: Shield,
  },
  standard: {
    label: 'Verified',
    className:
      'border-verified-standard/30 bg-verified-standard/10 text-verified-standard',
    icon: CheckCircle2,
  },
  partial: {
    label: 'Partially Verified',
    className: 'border-verified-partial bg-verified-partial/10 text-on-gold',
    icon: AlertTriangle,
  },
  none: {
    label: 'Unverified',
    className: 'border-verified-none/30 bg-verified-none/10 text-verified-none',
    icon: XCircle,
  },
}

export function ProofVerificationBadge({
  score,
  className,
}: ProofVerificationBadgeProps) {
  if (score === null) {
    return (
      <Badge variant="pending" className={cn('gap-1', className)}>
        <Clock className="h-3.5 w-3.5" />
        Pending Review
      </Badge>
    )
  }

  const level = getVerificationBadge(score)
  const { label, className: tierClassName, icon: Icon } = badgeConfig[level]

  return (
    <Badge className={cn('gap-1', tierClassName, className)}>
      <Icon className="h-3.5 w-3.5" />
      {label} ({score}%)
    </Badge>
  )
}
