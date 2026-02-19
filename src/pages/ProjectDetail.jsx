import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft, FaSignal } from 'react-icons/fa';

function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/data/projects.json')
      .then(response => response.json())
      .then(data => {
        const found = data.find(p => p.slug === slug);
        setProject(found);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading project:', error);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>
        <div className="spinner">Carregant...</div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>Projecte no trobat</h2>
        <Link to="/projects" className="btn btn-primary">Tornar a projectes</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ margin: '2rem 0' }}>
        <Link to="/projects" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', textDecoration: 'none' }}>
          <FaArrowLeft /> Tornar a projectes
        </Link>
      </div>

      <article className="card" style={{ padding: '3rem' }}>
        {project.image && (
          <img 
            src={project.image}
            alt={project.title}
            style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '0.5rem', marginBottom: '2rem' }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://picsum.photos/seed/${project.id}/800/400`;
            }}
          />
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h1>{project.title}</h1>
          <span className={`tag tag-${project.difficulty}`} style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
            <FaSignal /> {project.difficulty}
          </span>
        </div>

        <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>{project.description}</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
          <div>
            <h3>Objectiu</h3>
            <p>{project.objective}</p>
          </div>
          <div>
            <h3>Stack Tecnològic</h3>
            <ul>
              {project.stack.map((tech, index) => (
                <li key={index}>{tech}</li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h3>Mòduls de Laravel implicats</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {project.modules.map((module, index) => (
              <span key={index} className="tag tag-primary" style={{ fontSize: '0.9rem' }}>{module}</span>
            ))}
          </div>
        </div>

        <div>
          <h3>Característiques principals</h3>
          <ul style={{ columns: 2 }}>
            {project.features.map((feature, index) => (
              <li key={index} style={{ marginBottom: '0.5rem' }}>{feature}</li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}

export default ProjectDetail;