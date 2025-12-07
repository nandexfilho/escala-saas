import React from 'react';
import { Menu, ArrowRight } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-4 px-4 md:px-8 bg-brand-cream/80 backdrop-blur-md border-b border-gray-100/50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 flex items-center justify-center">
            <div className="grid grid-cols-2 gap-0.5">
               <div className="w-2 h-2 bg-brand-black rounded-full"></div>
               <div className="w-2 h-2 bg-brand-black rounded-full opacity-50"></div>
               <div className="w-2 h-2 bg-brand-black rounded-full opacity-50"></div>
               <div className="w-2 h-2 bg-brand-black rounded-full"></div>
            </div>
          </div>
          <span className="font-bold text-xl tracking-tight">Collabix</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#" className="hover:text-brand-black transition-colors">Features</a>
          <a href="#" className="hover:text-brand-black transition-colors">Pricing</a>
          <a href="#" className="hover:text-brand-black transition-colors">About</a>
          <a href="#" className="hover:text-brand-black transition-colors">Resources</a>
        </div>

        {/* Auth & CTA */}
        <div className="flex items-center gap-4">
          <button className="hidden md:block text-sm font-medium text-brand-black hover:opacity-70 transition-opacity">
            Log In
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-brand-black text-white text-sm font-medium rounded-full hover:scale-105 hover:shadow-lg transition-all duration-300">
            Get Started
            <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                <ArrowRight className="w-2.5 h-2.5 text-brand-black" />
            </div>
          </button>
          <button className="md:hidden text-brand-black">
            <Menu />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;