import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const mobileMenu = document.getElementById('mobile-menu');
      const mobileMenuButton = document.getElementById('mobile-menu-button');
      
      if (mobileMenu && mobileMenuButton && 
          !mobileMenu.contains(event.target as Node) && 
          !mobileMenuButton.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    closeMobileMenu();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white bg-opacity-95 backdrop-blur-sm z-50 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-xl font-bold tracking-tight" data-testid="logo">NB</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <a 
              href="#about" 
              className="nav-link text-sm font-medium text-gray-600 hover:text-black"
              onClick={(e) => handleSmoothScroll(e, '#about')}
              data-testid="link-about"
            >
              About
            </a>
            <a 
              href="#projects" 
              className="nav-link text-sm font-medium text-gray-600 hover:text-black"
              onClick={(e) => handleSmoothScroll(e, '#projects')}
              data-testid="link-projects"
            >
              Projects
            </a>
            <a 
              href="#skills" 
              className="nav-link text-sm font-medium text-gray-600 hover:text-black"
              onClick={(e) => handleSmoothScroll(e, '#skills')}
              data-testid="link-skills"
            >
              Skills
            </a>
            <a 
              href="#contact" 
              className="nav-link text-sm font-medium text-gray-600 hover:text-black"
              onClick={(e) => handleSmoothScroll(e, '#contact')}
              data-testid="link-contact"
            >
              Contact
            </a>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              id="mobile-menu-button"
              onClick={toggleMobileMenu}
              className="text-gray-600 hover:text-black transition-colors"
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <div 
        id="mobile-menu" 
        className={`mobile-menu fixed top-16 right-0 w-64 h-full bg-white shadow-xl md:hidden ${
          isMobileMenuOpen ? 'active' : ''
        }`}
      >
        <div className="px-6 py-8 space-y-6">
          <a 
            href="#about" 
            className="block text-lg font-medium text-gray-600 hover:text-black transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#about')}
            data-testid="mobile-link-about"
          >
            About
          </a>
          <a 
            href="#projects" 
            className="block text-lg font-medium text-gray-600 hover:text-black transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#projects')}
            data-testid="mobile-link-projects"
          >
            Projects
          </a>
          <a 
            href="#skills" 
            className="block text-lg font-medium text-gray-600 hover:text-black transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#skills')}
            data-testid="mobile-link-skills"
          >
            Skills
          </a>
          <a 
            href="#contact" 
            className="block text-lg font-medium text-gray-600 hover:text-black transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#contact')}
            data-testid="mobile-link-contact"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
