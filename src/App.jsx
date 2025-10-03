import { Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import "./App.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          🚀 SpaceApps
        </Link>

        <div className={`nav-links ${open ? "open" : ""}`}>
          <Link to="/" onClick={() => setOpen(false)}>Inicio</Link>
          <Link to="/sobre" onClick={() => setOpen(false)}>Sobre</Link>
        </div>

        <button className="hamburger" onClick={() => setOpen(!open)}>
          {open ? "✖" : "☰"}
        </button>
      </div>
    </nav>
  );
}


function Inicio() {
  return (
    <section className="intro-section">
      <div className="intro-container">
        <h1 className="intro-title">🌠 Simulador de Meteoritos</h1>
        <p className="intro-text">
          Bienvenido al Simulador de Meteoritos, una herramienta interactiva
          que te permite explorar cómo los meteoritos impactan la Tierra.
          Descubre trayectorias, velocidad de entrada, ángulos de impacto y
          efectos sobre diferentes superficies.
        </p>

        <img 
          src="/img/simcap.png" 
          alt="Meteorito" 
          className="intro-image" 
        />

        <p className="intro-text">
          Este simulador está diseñado para estudiantes, aficionados y
          científicos que quieran experimentar con física, astronomía y
          fenómenos naturales de forma segura y educativa.
        </p>
        <a href="#simulador" className="intro-button">
          🚀 Ir al Simulador
        </a>
      </div>
    </section>
  );
}


function Sobre() {
  const miembros = [
    { nombre: "Alejandro León", rol: "Desarrollador Frontend", foto: "/img/PersonaPlaceholder.png" },
    { nombre: "Moises Rojas", rol: "Datos y modelado físico", foto: "/img/PersonaPlaceholder.png" },
    { nombre: "Quimey Azuara", rol: "Física de simulación", foto: "/img/PersonaPlaceholder.png" },
    { nombre: "Danielle Frausto", rol: "Artista y diseñador", foto: "/img/PersonaPlaceholder.png" },
    { nombre: "Juan Pablo", rol: "Tester", foto: "/img/PersonaPlaceholder.png" },
  ];

  return (
    <section className="sobre-section">
      <div className="sobre-container">
        <h1 className="sobre-title">👩‍🚀 Nuestro Equipo</h1>
        <p className="sobre-text">
          Conoce a las mentes detrás del Simulador de Meteoritos. Cada miembro
          aporta habilidades únicas para crear una experiencia educativa y divertida.
        </p>
        <div className="miembros-grid">
          {miembros.map((miembro, index) => (
            <div key={index} className="miembro-card">
              <img src={miembro.foto} alt={miembro.nombre} className="miembro-foto" />
              <h3 className="miembro-nombre">{miembro.nombre}</h3>
              <p className="miembro-rol">{miembro.rol}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



export default function App() {
  return (
    <div>
      <Navbar />
      <div className="content">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/sobre" element={<Sobre />} />
        </Routes>
      </div>
    </div>
  );
}
