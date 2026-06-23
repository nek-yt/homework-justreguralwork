import React from 'react';
import { NavLink } from 'react-router';
import { ShoppingCart } from 'lucide-react';
import { Badge } from '@mui/material';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-3xl  border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between text-white">
        <div className="flex items-center gap-8">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `${isActive ? 'text-emerald-600 scale-150 mr-2 font-medium' : 'text-gray-400 hover:text-blue-500'}`
            }
          >
            Home
          </NavLink>
          <NavLink 
            to="/yagala" 
            className={({ isActive }) => 
              `transition-colors ${isActive ? 'text-emerald-600 scale-150 mx-2 font-medium' : 'text-gray-400 hover:text-blue-500'}`
            }
          >
            Products
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => 
              `transition-colors ${isActive ? 'text-emerald-600 scale-150 ml-2 font-medium' : 'text-gray-400 hover:text-blue-500'}`
            }
          >
            About
          </NavLink>
        </div>

        <div className="text-3xl italic text-gray-700 font-serif">
          comfy
        </div>

        <div className="cursor-pointer">
          <Badge badgeContent={0} color="warning">
            <ShoppingCart className="w-6 h-6 text-gray-700" />
          </Badge>
        </div>
      </nav>
    </header>
  );
};

export default Header;