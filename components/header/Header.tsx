import Link from 'next/link';
import './header.css';

interface HeaderProps {
  name: string;
  email: string;
  phone: string;
  website: string;
  photoSrc: string;
}

const Header = ({ name, email, phone, website, photoSrc }: HeaderProps) => {
  return (
    <header className="cv-header">
      <div>
        <h1 className="cv-name">{name}</h1>
        <p className="cv-contact">
          📧 {email} | ☎️ {phone} | 🌐 {website}
        </p>
      </div>
      <Link href="/profile">
        <img className="cv-photo" src={photoSrc} alt="Profilová fotka" />
      </Link>
    </header>
  );
};

export default Header;
