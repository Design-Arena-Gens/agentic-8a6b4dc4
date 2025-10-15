import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="bg-white border-b border-neutral-200 sticky top-0 z-50">
      <nav className="container-custom py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Image src="/logo.svg" alt="VoltSense Logo" width={160} height={48} priority />
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-neutral-700 hover:text-primary-600 font-medium transition-colors">
              Home
            </Link>
            <Link href="/features" className="text-neutral-700 hover:text-primary-600 font-medium transition-colors">
              Features
            </Link>
            <Link href="/contact" className="text-neutral-700 hover:text-primary-600 font-medium transition-colors">
              Contact
            </Link>
            <Link href="/contact" className="btn-primary">
              Get Started
            </Link>
          </div>
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-neutral-100 transition-colors"
            aria-label="Open menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
