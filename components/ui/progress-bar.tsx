'use client'

interface ProgressBarProps {
  value: number
  className?: string
  barClassName?: string
  height?: 'sm' | 'md' | 'lg'
}

export function ProgressBar({ 
  value, 
  className = '', 
  barClassName = 'bg-[#145214]',
  height = 'sm'
}: ProgressBarProps) {
  const heightClass = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4'
  }[height]

  // Convert percentage to width class
  const getWidthClass = (percentage: number) => {
    const clampedValue = Math.min(Math.max(percentage, 0), 100)
    if (clampedValue === 0) return 'w-0'
    if (clampedValue <= 5) return 'w-[5%]'
    if (clampedValue <= 10) return 'w-[10%]'
    if (clampedValue <= 15) return 'w-[15%]'
    if (clampedValue <= 20) return 'w-1/5'
    if (clampedValue <= 25) return 'w-1/4'
    if (clampedValue <= 30) return 'w-[30%]'
    if (clampedValue <= 35) return 'w-[35%]'
    if (clampedValue <= 40) return 'w-2/5'
    if (clampedValue <= 45) return 'w-[45%]'
    if (clampedValue <= 50) return 'w-1/2'
    if (clampedValue <= 55) return 'w-[55%]'
    if (clampedValue <= 60) return 'w-3/5'
    if (clampedValue <= 65) return 'w-[65%]'
    if (clampedValue <= 70) return 'w-[70%]'
    if (clampedValue <= 75) return 'w-3/4'
    if (clampedValue <= 80) return 'w-4/5'
    if (clampedValue <= 85) return 'w-[85%]'
    if (clampedValue <= 90) return 'w-[90%]'
    if (clampedValue <= 95) return 'w-[95%]'
    return 'w-full'
  }

  return (
    <div className={`w-full bg-gray-700 rounded-full ${heightClass} ${className}`}>
      <div
        className={`${heightClass} rounded-full transition-all duration-300 ${barClassName} ${getWidthClass(value)}`}
      />
    </div>
  )
}

interface GradientProgressBarProps {
  value: number
  className?: string
  height?: 'sm' | 'md' | 'lg'
}

export function GradientProgressBar({ 
  value, 
  className = '',
  height = 'md'
}: GradientProgressBarProps) {
  return (
    <ProgressBar
      value={value}
      className={className}
      barClassName="bg-gradient-to-r from-[#328CC1] to-[#145214]"
      height={height}
    />
  )
}
