interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export default function Logo({ className = '', size = 'md', variant = 'dark' }: LogoProps) {
  const sizes = {
    sm: { height: 'h-7' },
    md: { height: 'h-9' },
    lg: { height: 'h-12' },
  };

  const { height } = sizes[size];

  // Use the actual logo image
  // On dark backgrounds (variant=light) use the white version
  // On light backgrounds (variant=dark) use the dark version
  const src = variant === 'light' ? '/logo-light.svg' : '/logo-dark.svg';

  return (
    <img
      src={src}
      alt="DelegIT"
      className={`${height} w-auto ${className}`}
    />
  );
}
