import React from 'react';
import { Code2 } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <Code2 size={32} className="logo-icon" />
          <h1>Code Morpher</h1>
        </div>
        <p>Convert Python to JavaScript, Java, or C++ instantly</p>
      </div>
    </header>
  );
};

export default Header;
