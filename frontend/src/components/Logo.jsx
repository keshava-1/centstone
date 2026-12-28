import { Link } from 'react-router-dom';
import company from '@/data/company.json';
import logoImg from '@/assets/centstone-logo.png';
import logoWhiteImg from '@/assets/centstone-logo-white.png';

export default function Logo({ variant = 'dark' }) {
  const src = variant === 'white' ? logoWhiteImg : logoImg;

  return (
    <Link
      to="/"
      className="inline-flex items-center focus-visible:outline-accent"
      aria-label={`${company.name} home`}
    >
      <img
        src={src}
        alt="Centstone — Each Step Forward"
        width={180}
        height={56}
        className="h-[44px] md:h-[56px] w-auto"
      />
    </Link>
  );
}
