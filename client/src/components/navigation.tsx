import { useState } from "react";
import { Menu, X, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <TrendingUp className="text-primary text-2xl" />
              <span className="text-xl font-bold">CryptoFlow</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-gray-300 hover:text-primary transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('markets')}
                className="text-gray-300 hover:text-primary transition-colors"
              >
                Markets
              </button>
              <button 
                onClick={() => scrollToSection('features')}
                className="text-gray-300 hover:text-primary transition-colors"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-gray-300 hover:text-primary transition-colors"
              >
                About
              </button>
            </div>
            
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/login" className="text-gray-300 hover:text-primary transition-colors">
                Sign In
              </Link>
              <Link href="/register" className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Get Started
              </Link>
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-300 hover:text-primary"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-gray-900/95 backdrop-blur-md md:hidden">
          <div className="flex flex-col items-center justify-center min-h-screen space-y-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-2xl text-gray-300 hover:text-primary transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('markets')}
              className="text-2xl text-gray-300 hover:text-primary transition-colors"
            >
              Markets
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className="text-2xl text-gray-300 hover:text-primary transition-colors"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-2xl text-gray-300 hover:text-primary transition-colors"
            >
              About
            </button>
            <div className="flex flex-col items-center space-y-4 mt-8">
              <Link 
                href="/login" 
                className="text-xl text-gray-300 hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sign In
              </Link>
              <Link 
                href="/register" 
                className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors text-xl"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
