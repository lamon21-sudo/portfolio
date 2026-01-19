interface SkillBadgeProps {
  name: string;
  variant?: 'default' | 'accent';
}

export default function SkillBadge({ name, variant = 'default' }: SkillBadgeProps) {
  const variants = {
    default: 'bg-slate-100 text-slate-700 border-slate-200',
    accent: 'bg-accent-50 text-accent-700 border-accent-200',
  };

  return (
    <span
      className={`inline-block px-3 py-1.5 text-sm font-medium rounded-full border ${variants[variant]}`}
    >
      {name}
    </span>
  );
}
