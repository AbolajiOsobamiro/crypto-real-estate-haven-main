import { NavLink } from 'react-router-dom';
import { Bitcoin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-luxury-navy text-white py-12">
      <div className="container-luxury">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1 lg:col-span-1">
            <div className="flex items-center">
              <span className="text-white font-serif text-xl font-semibold tracking-tight">Royal Estate</span>
              <span className="ml-2 text-luxury-gold font-light italic text-xs">Bitcoin Luxury</span>
            </div>
            <p className="mt-4 text-sm text-gray-300">
              Exclusive properties with the privacy and security of Bitcoin transactions.
            </p>
            <div className="flex items-center mt-6">
              <Bitcoin className="h-5 w-5 text-luxury-gold" />
              <span className="ml-2 text-sm">Bitcoin Accepted</span>
            </div>
          </div>
          
          <div>
            <h3 className="text-luxury-gold font-medium mb-4 uppercase text-sm tracking-wider">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <NavLink to="/" className="text-gray-300 hover:text-white text-sm transition-colors">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/properties" className="text-gray-300 hover:text-white text-sm transition-colors">
                  Properties
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="text-gray-300 hover:text-white text-sm transition-colors">
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-luxury-gold font-medium mb-4 uppercase text-sm tracking-wider">Properties</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
                  Featured Estates
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
                  Luxury Apartments
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
                  Premium Villas
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
                  Island Properties
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-luxury-gold font-medium mb-4 uppercase text-sm tracking-wider">Contact</h3>
            <ul className="space-y-2">
              <li className="text-gray-300 text-sm">
                1 Grosvenor Place, London SW1X 7JH
              </li>
              <li className="text-gray-300 text-sm">
                +44 (0)20 7123 4567
              </li>
              <li className="text-gray-300 text-sm">
                enquiries@royalestate.co.uk
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Royal Estate. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Bitcoin FAQ</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
