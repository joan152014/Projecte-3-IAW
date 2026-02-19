import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import CodeBlock from '../components/CodeBlock';
import { FaArrowLeft, FaClock, FaSignal, FaList } from 'react-icons/fa';

function RecipeDetail() {
  const { slug } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/data/recipes.json')
      .then(response => response.json())
      .then(data => {
        const found = data.find(r => r.slug === slug);
        setRecipe(found);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading recipe:', error);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>
        Cargando...
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>Receta no encontrada</h2>
        <Link to="/recipes" className="btn btn-primary">Volver a recetas</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ margin: '2rem 0' }}>
        <Link to="/recipes" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', textDecoration: 'none' }}>
          <FaArrowLeft /> Volver a recetas
        </Link>
      </div>

      <article className="card" style={{ padding: '3rem' }}>
        {recipe.image_url && (
          <img 
            src={recipe.image_url} 
            alt={recipe.title}
            style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '0.5rem', marginBottom: '2rem' }}
          />
        )}

        <h1>{recipe.title}</h1>
        
        <div style={{ display: 'flex', gap: '2rem', margin: '1rem 0', flexWrap: 'wrap' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaClock /> Tiempo: {recipe.time}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaSignal /> Dificultad: {recipe.difficulty}
          </span>
        </div>

        <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>{recipe.description}</p>

        <div style={{ marginBottom: '2rem' }}>
          <h3>Tags</h3>
          <div>
            {recipe.tags.map(tag => (
              <span key={tag} className="tag tag-primary">{tag}</span>
            ))}
          </div>
        </div>

        {recipe.prerequisites && (
          <div style={{ marginBottom: '2rem' }}>
            <h3>Prerrequisitos</h3>
            <ul>
              {recipe.prerequisites.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
          </div>
        )}

        <div style={{ marginBottom: '2rem' }}>
          <h3>Pasos a seguir</h3>
          <ol style={{ paddingLeft: '1.5rem' }}>
            {recipe.steps.map((step, index) => (
              <li key={index} style={{ marginBottom: '0.5rem' }}>{step}</li>
            ))}
          </ol>
        </div>

        <h3>Código de ejemplo</h3>
        {recipe.code_snippets.map((snippet, index) => (
          <div key={index} style={{ marginBottom: '2rem' }}>
            <h4>{snippet.title}</h4>
            <CodeBlock code={snippet.code} language="php" />
          </div>
        ))}
      </article>
    </div>
  );
}

export default RecipeDetail;