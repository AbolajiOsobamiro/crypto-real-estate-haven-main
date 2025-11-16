
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="bg-luxury-cream shadow-sm py-4 sticky top-0 z-50">
      <div className="container-luxury flex justify-between items-center">
        {/* Logo */}
        <NavLink to="/" className="flex items-center">
          <span className="text-luxury-navy font-serif text-2xl font-semibold tracking-tight">Royal Estate</span>
          <span className="ml-2 text-luxury-gold-dark font-light italic text-sm">Bitcoin Luxury</span>
        </NavLink>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              isActive ? "text-luxury-gold-dark font-medium" : "text-luxury-navy hover:text-luxury-gold-dark transition-colors"
            }
          >
            Home
          </NavLink>
          <NavLink 
            to="/properties" 
            className={({ isActive }) => 
              isActive ? "text-luxury-gold-dark font-medium" : "text-luxury-navy hover:text-luxury-gold-dark transition-colors"
            }
          >
            Properties
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => 
              isActive ? "text-luxury-gold-dark font-medium" : "text-luxury-navy hover:text-luxury-gold-dark transition-colors"
            }
          >
            Contact
          </NavLink>
          <Button className="ml-4 bg-luxury-gold text-luxury-navy hover:bg-luxury-gold-dark hover:text-white transition-colors duration-300">
            Request Viewing
          </Button>
        </div>
        
        {/* Mobile menu button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-luxury-navy focus:outline-none">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-luxury-cream absolute left-0 right-0 shadow-lg z-50 py-4 animate-fade-in">
          <div className="container-luxury flex flex-col space-y-4">
            <NavLink 
              to="/" 
              onClick={closeMenu}
              className={({ isActive }) => 
                isActive ? "text-luxury-gold-dark font-medium py-2" : "text-luxury-navy hover:text-luxury-gold-dark transition-colors py-2"
              }
            >
              Home
            </NavLink>
            <NavLink 
              to="/properties" 
              onClick={closeMenu}
              className={({ isActive }) => 
                isActive ? "text-luxury-gold-dark font-medium py-2" : "text-luxury-navy hover:text-luxury-gold-dark transition-colors py-2"
              }
            >
              Properties
            </NavLink>
            <NavLink 
              to="/contact" 
              onClick={closeMenu}
              className={({ isActive }) => 
                isActive ? "text-luxury-gold-dark font-medium py-2" : "text-luxury-navy hover:text-luxury-gold-dark transition-colors py-2"
              }
            >
              Contact
            </NavLink>
            <Button className="bg-luxury-gold text-luxury-navy hover:bg-luxury-gold-dark hover:text-white transition-colors duration-300 w-full mt-2">
              Request Viewing
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
