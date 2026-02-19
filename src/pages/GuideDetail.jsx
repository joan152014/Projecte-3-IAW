import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import CodeBlock from '../components/CodeBlock';
import { FaArrowLeft, FaBookmark, FaRegBookmark } from 'react-icons/fa';

function GuideDetail() {
  const { slug } = useParams();
  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    fetch('/data/guide.json')
      .then(response => response.json())
      .then(data => {
        const found = data.find(t => t.slug === slug);
        setTopic(found);
        setLoading(false);

        // Check if bookmarked
        const bookmarks = JSON.parse(localStorage.getItem('guideBookmarks') || '[]');
        setIsBookmarked(bookmarks.includes(found?.id));
      })
      .catch(error => {
        console.error('Error loading topic:', error);
        setLoading(false);
      });
  }, [slug]);

  const toggleBookmark = () => {
    const bookmarks = JSON.parse(localStorage.getItem('guideBookmarks') || '[]');
    let newBookmarks;
    
    if (isBookmarked) {
      newBookmarks = bookmarks.filter(id => id !== topic.id);
    } else {
      newBookmarks = [...bookmarks, topic.id];
    }
    
    localStorage.setItem('guideBookmarks', JSON.stringify(newBookmarks));
    setIsBookmarked(!isBookmarked);
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>
        Cargando...
      </div>
    );
  }

  if (!topic) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>Tema no encontrado</h2>
        <Link to="/guide" className="btn btn-primary">Volver a la guía</Link>
      </div>
    );
  }

  // Split content to identify code blocks
  const contentParts = topic.content.split(/(```php\n[\s\S]*?```|```bash\n[\s\S]*?```)/g);

  return (
    <div className="container">
      <div style={{ margin: '2rem 0' }}>
        <Link to="/guide" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', textDecoration: 'none' }}>
          <FaArrowLeft /> Volver a la guía
        </Link>
      </div>

      <article className="card" style={{ padding: '3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1>{topic.title}</h1>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <span className={`tag tag-${topic.difficulty}`}>{topic.difficulty}</span>
              <span className="tag">{topic.category}</span>
            </div>
          </div>
          <button onClick={toggleBookmark} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {isBookmarked ? <FaBookmark /> : <FaRegBookmark />}
            {isBookmarked ? 'Guardado' : 'Guardar'}
          </button>
        </div>

        <div className="content">
          {contentParts.map((part, index) => {
            if (part.startsWith('```php')) {
              const code = part.replace('```php', '').replace('```', '').trim();
              return <CodeBlock key={index} code={code} language="php" />;
            } else if (part.startsWith('```bash')) {
              const code = part.replace('```bash', '').replace('```', '').trim();
              return <CodeBlock key={index} code={code} language="bash" />;
            } else {
              return <div key={index} dangerouslySetInnerHTML={{ __html: part.replace(/\n/g, '<br />') }} />;
            }
          })}
        </div>
      </article>
    </div>
  );
}

export default GuideDetail;