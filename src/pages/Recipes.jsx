import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaClock, FaSignal } from 'react-icons/fa';

function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);

  useEffect(() => {
    fetch('/data/recipes.json')
      .then(response => response.json())
      .then(data => {
        setRecipes(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading recipes:', error);
        setLoading(false);
      });
  }, []);

  const allTags = [...new Set(recipes.flatMap(recipe => recipe.tags))];

  const toggleTag = (tag) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTags = selectedTags.length === 0 ||
                       selectedTags.every(tag => recipe.tags.includes(tag));
    return matchesSearch && matchesTags;
  });

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>
        Cargando...
      </div>
    );
  }

  return (
    <div className="container">
      <section style={{ margin: '3rem 0' }}>
        <h1>Laravel Cookbook</h1>
        <p>Recetas prácticas para problemas comunes en Laravel.</p>

        <div style={{ margin: '2rem 0' }}>
          <div style={{ position: 'relative', marginBottom: '1rem' }}>
            <FaSearch style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input
              type="text"
              placeholder="Buscar recetas..."
              className="search-input"
              style={{ paddingLeft: '2.5rem' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-buttons">
            {allTags.map(tag => (
              <button
                key={tag}
                className={`filter-btn ${selectedTags.includes(tag) ? 'active' : ''}`}
                onClick={() => toggleTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="grid">
          {filteredRecipes.map(recipe => (
            <Link to={`/recipes/${recipe.slug}`} key={recipe.id} style={{ textDecoration: 'none' }}>
              <div className="card">
                {recipe.image && (
                  <img 
                    src={recipe.image} 
                    alt={recipe.title}
                    style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '0.5rem', marginBottom: '1rem' }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://picsum.photos/seed/${recipe.id}/400/200`;
                    }}
                  />
                )}
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <FaClock /> {recipe.time}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <FaSignal /> {recipe.difficulty}
                  </span>
                </div>
                <h3>{recipe.title}</h3>
                <p>{recipe.description}</p>
                <div style={{ marginTop: '1rem' }}>
                  {recipe.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="tag tag-primary">{tag}</span>
                  ))}
                  {recipe.tags.length > 3 && (
                    <span className="tag">+{recipe.tags.length - 3}</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Recipes;