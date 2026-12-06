import learnerAvatar from '../assets/images/learner-avatar.jpg';
import tutorAvatar from '../assets/images/tutor-avatar.jpg';

interface AvatarProps {
  size?: number;
  className?: string;
}

function Portrait({ src, alt, size, className = '' }: AvatarProps & {
  src: string;
  alt: string;
  size: number;
}) {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={`block shrink-0 rounded-full object-cover ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

export function AkashAvatar({ size = 96, className }: AvatarProps) {
  return <Portrait src={learnerAvatar} alt="Learner profile" size={size} className={className} />;
}

export function ElenaAvatar({ size = 140, className }: AvatarProps) {
  return <Portrait src={tutorAvatar} alt="Elena, your English tutor" size={size} className={className} />;
}
