export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary';
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold';
  const variantClasses = {
    default: 'bg-gray-500/20 text-gray-300',
    primary: 'bg-accent-cyan/20 text-accent-cyan',
    secondary: 'bg-accent-violet/20 text-accent-violet',
  };

  return (
    <div className={`${baseClasses} ${variantClasses[variant]}`}>
      {children}
    </div>
  );
}
