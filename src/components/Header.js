import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Home, Bookmark } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <BookOpen size={28} />
          E-Book Reader
        </Link>
        
        <nav>
          <ul className="nav-links">
            <li>
              <Link to="/">
                <Home size={18} />
                Home
              </Link>
            </li>
            <li>
              <Link to="/saved">
                <Bookmark size={18} />
                Saved Books
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;