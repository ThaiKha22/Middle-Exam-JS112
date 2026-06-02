import { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [searchValue, setSearchValue] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="logo">
          <span className="logo-text">Anonime</span>
        </div>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#" className="nav-link active">Home</a></li>
          <li><a href="#" className="nav-link">List anime</a></li>
        </ul>

        <div className="search-wrapper">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search anime or movie"
            value={searchValue}
            onChange={e => setSearchValue(e.target.value)}
            className="search-input"
          />
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </nav>
  );
}
