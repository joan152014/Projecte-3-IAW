import React, { useState, useEffect } from 'react';
import { FaSearch, FaBookmark, FaRegBookmark } from 'react-icons/fa';

function Glossary() {
  const [terms, setTerms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [bookmarkedTerms, setBookmarkedTerms] = useState([]);

  useEffect(() => {
    // Simular carga de términos del glosario
    const glossaryTerms = [
      { id: 1, term: 'Migration', definition: 'Sistema de control de versiones para la base de datos que permite modificarla fácilmente.', category: 'Database' },
      { id: 2, term: 'Seeder', definition: 'Clases que permiten poblar la base de datos con datos de prueba.', category: 'Database' },
      { id: 3, term: 'Facade', definition: 'Clase que proporciona una interfaz estática a servicios del contenedor.', category: 'Architecture' },
      { id: 4, term: 'Eloquent', definition: 'ORM (Object-Relational Mapper) que proporciona una implementación activa de registro.', category: 'Database' },
      { id: 5, term: 'Blade', definition: 'Motor de plantillas simple pero potente incluido con Laravel.', category: 'Views' },
      { id: 6, term: 'Middleware', definition: 'Mecanismo para filtrar las peticiones HTTP que entran en tu aplicación.', category: 'Security' },
      { id: 7, term: 'Service Provider', definition: 'Lugar central donde se configura y registran los servicios de la aplicación.', category: 'Architecture' },
      { id: 8, term: 'Contract', definition: 'Interfaces que definen los servicios principales del framework.', category: 'Architecture' },
      { id: 9, term: 'Policy', definition: 'Clases que organizan la lógica de autorización para modelos o recursos.', category: 'Security' },
      { id: 10, term: 'Scope', definition: 'Forma de reutilizar consultas comunes en Eloquent.', category: 'Database' },
      { id: 11, term: 'Accessor', definition: 'Métodos que transforman los atributos de Eloquent al acceder a ellos.', category: 'Database' },
      { id: 12, term: 'Mutator', definition: 'Métodos que transforman los atributos de Eloquent al asignarlos.', category: 'Database' },
      { id: 13, term: 'Tinker', definition: 'REPL (Read-Eval-Print Loop) interactivo para Laravel.', category: 'Tools' },
      { id: 14, term: 'Artisan', definition: 'Interfaz de línea de comandos incluida con Laravel.', category: 'Tools' },
      { id: 15, term: 'Schedule', definition: 'Sistema para programar tareas cron dentro de Laravel.', category: 'Tools' }
    ];
    
    setTerms(glossaryTerms);
    setLoading(false);

    // Cargar bookmarks
    const saved = JSON.parse(localStorage.getItem('glossaryBookmarks') || '[]');
    setBookmarkedTerms(saved);
  }, []);

  const toggleBookmark = (termId) => {
    let newBookmarks;
    if (bookmarkedTerms.includes(termId)) {
      newBookmarks = bookmarkedTerms.filter(id => id !== termId);
    } else {
      newBookmarks = [...bookmarkedTerms, termId];
    }
    setBookmarkedTerms(newBookmarks);
    localStorage.setItem('glossaryBookmarks', JSON.stringify(newBookmarks));
  };

  const filteredTerms = terms.filter(term =>
    term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    term.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = [...new Set(terms.map(t => t.category))];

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
        <h1>Glosario Laravel</h1>
        <p>Términos y conceptos fundamentales de Laravel explicados de forma clara.</p>

        <div style={{ margin: '2rem 0' }}>
          <div style={{ position: 'relative' }}>
            <FaSearch style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input
              type="text"
              placeholder="Buscar términos..."
              className="search-input"
              style={{ paddingLeft: '2.5rem' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h3>Filtrar por categoría</h3>
          <div className="filter-buttons">
            <button className="filter-btn" onClick={() => setSearchTerm('')}>Todos</button>
            {categories.map(category => (
              <button
                key={category}
                className="filter-btn"
                onClick={() => setSearchTerm(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h3>
            Términos guardados 
            {bookmarkedTerms.length > 0 && ` (${bookmarkedTerms.length})`}
          </h3>
        </div>

        <div className="grid">
          {filteredTerms.map(term => (
            <div key={term.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ margin: 0 }}>{term.term}</h3>
                <button
                  onClick={() => toggleBookmark(term.id)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.25rem' }}
                >
                  {bookmarkedTerms.includes(term.id) ? <FaBookmark color="#ff2d20" /> : <FaRegBookmark />}
                </button>
              </div>
              <p>{term.definition}</p>
              <span className="tag">{term.category}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Glossary;