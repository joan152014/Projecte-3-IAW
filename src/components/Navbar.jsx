import React from 'react';
import { Link } from 'react-router-dom';
import { FaLaravel, FaBook, FaUtensils, FaProjectDiagram, FaBookmark } from 'react-icons/fa';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="logo">
          <FaLaravel /> Laravel Guide
        </Link>
        <div className="nav-links">
          <Link to="/guide"><FaBook /> Guía</Link>
          <Link to="/recipes"><FaUtensils /> Recetas</Link>
          <Link to="/projects"><FaProjectDiagram /> Proyectos</Link>
          <Link to="/glossary"><FaBookmark /> Glosario</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;