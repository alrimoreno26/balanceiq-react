/**
 * Card Component - Pure presentational component
 * 
 * Responsive container with consistent styling.
 */

interface CardProps {
  children: React.ReactNode
  className?: string
  padding?: 'sm' | 'md' | 'lg'
}

export function Card({ 
  children, 
  className = '',
  padding = 'md' 
}: CardProps) {
  const paddingClasses = {
    sm: 'p-3',
    md: 'p-4 sm:p-6',
    lg: 'p-6 sm:p-8',
  }
  
  return (
    <div 
      className={`bg-white rounded-lg shadow-md border border-gray-200 ${paddingClasses[padding]} ${className}`}
    >
      {children}
    </div>
  )
}
