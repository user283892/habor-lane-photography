import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="logo-link" aria-label="Harbor Lane Photography home">
        <Image src="/images/logo.svg" alt="Harbor Lane Photography" width={220} height={40} />
      </Link>
      <nav className="site-nav">
        <Link href="/portfolio">Portfolio</Link>
        <Link href="/services">Services</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </header>
  );
}
