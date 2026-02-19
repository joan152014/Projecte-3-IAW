import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaSignal } from 'react-icons/fa';

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  useEffect(() => {
    fetch('/data/projects.json')
      .then(response => response.json())
      .then(data => {
        setProjects(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading projects:', error);
        setLoading(false);
      });
  }, []);

  const difficulties = ['all', ...new Set(projects.map(p => p.difficulty))];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = selectedDifficulty === 'all' || project.difficulty === selectedDifficulty;
    return matchesSearch && matchesDifficulty;
  });

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>
        <div className="spinner">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <section style={{ margin: '3rem 0' }}>
        <h1>Projectes Laravel</h1>
        <p>Cases d'ús reals que demostren la versatilitat de Laravel.</p>

        <div style={{ margin: '2rem 0' }}>
          <div style={{ position: 'relative', marginBottom: '1rem' }}>
            <FaSearch style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input
              type="text"
              placeholder="Buscar projectes..."
              className="search-input"
              style={{ paddingLeft: '2.5rem' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-buttons">
            {difficulties.map(difficulty => (
              <button
                key={difficulty}
                className={`filter-btn ${selectedDifficulty === difficulty ? 'active' : ''}`}
                onClick={() => setSelectedDifficulty(difficulty)}
              >
                {difficulty === 'all' ? 'Tots' : difficulty}
              </button>
            ))}
          </div>
        </div>

        <div className="grid">
          {filteredProjects.map(project => (
            <Link to={`/projects/${project.slug}`} key={project.id} style={{ textDecoration: 'none' }}>
              <div className="card">
                {project.image && (
                  <img 
                    src={project.image}
                    alt={project.title}
                    style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '0.5rem', marginBottom: '1rem' }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://picsum.photos/seed/${project.id}/400/200`;
                    }}
                  />
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span className={`tag tag-${project.difficulty}`}>{project.difficulty}</span>
                  <span style={{ color: '#4caf50' }}>Veure detalls →</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div style={{ marginTop: '1rem' }}>
                  <strong>Stack:</strong> {project.stack.join(', ')}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Projects;