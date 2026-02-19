import React from 'react';
import { Link } from 'react-router-dom';
import { FaLaravel, FaRocket, FaCode, FaUsers } from 'react-icons/fa';

function Home() {
  const features = [
    {
      icon: <FaLaravel />,
      title: 'Framework PHP Moderno',
      description: 'Laravel es el framework PHP más popular, con sintaxis elegante y herramientas poderosas.'
    },
    {
      icon: <FaRocket />,
      title: 'Alto Rendimiento',
      description: 'Optimizado para velocidad y escalabilidad, perfecto para aplicaciones modernas.'
    },
    {
      icon: <FaCode />,
      title: 'Código Expresivo',
      description: 'Escribe código limpio y mantenible con la sintaxis elegante de Laravel.'
    },
    {
      icon: <FaUsers />,
      title: 'Gran Comunidad',
      description: 'Ecosistema enorme con paquetes, herramientas y soporte de la comunidad.'
    }
  ];

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Domina Laravel</h1>
            <p>El framework PHP para artesanos web. Aprende con guías prácticas, ejemplos reales y proyectos completos.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Link to="/guide" className="btn btn-primary">Explorar Guía</Link>
              <Link to="/recipes" className="btn btn-outline">Ver Recetas</Link>
              <Link to="/projects" className="btn btn-outline">Proyectos</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <section style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2>¿Por qué Laravel?</h2>
          <p style={{ maxWidth: '600px', margin: '1rem auto' }}>
            Laravel facilita las tareas comunes como autenticación, routing, sesiones y caching, 
            permitiéndote enfocarte en lo que hace única tu aplicación.
          </p>
        </section>

        <section className="grid">
          {features.map((feature, index) => (
            <div key={index} className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', color: '#ff2d20', marginBottom: '1rem' }}>
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </section>

        <section style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '4rem 2rem',
          borderRadius: '1rem',
          margin: '4rem 0',
          textAlign: 'center'
        }}>
          <h2>¿Qué encontrarás en esta guía?</h2>
          <div className="grid" style={{ marginTop: '2rem' }}>
            <div>
              <h3>📚 Guía Completa</h3>
              <p>Temas fundamentales de Laravel con ejemplos prácticos</p>
            </div>
            <div>
              <h3>👩‍🍳 Recetas</h3>
              <p>Soluciones listas para problemas comunes</p>
            </div>
            <div>
              <h3>🚀 Proyectos Reales</h3>
              <p>Casos de uso que podrías encontrar en el mundo laboral</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Home;