import './News.css'
import { Calendar } from 'lucide-react'
import { getAllNews } from '../../services/NewsService'
import type { NewsArticle } from '../../services/NewsService'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

interface NewsProps {
  variant?: 'grid' | 'list';
  filterTag?: string | null;
}

export default function News({ variant = 'grid', filterTag = null }: NewsProps) {
  const [articles, setArticles] = useState<NewsArticle[]>([]);

  useEffect(() => {
    const allNews = getAllNews();
    if (filterTag) {
      setArticles(allNews.filter(a => a.tags.includes(filterTag)));
    } else {
      setArticles(allNews);
    }
  }, [filterTag]);

  if (articles.length === 0) {
    return (
      <div className="no-news">
        <p>No articles found for this category.</p>
      </div>
    );
  }

  if (variant === 'list') {
    return (
      <div className="news-list-view">
        <div className="news-vertical-list">
          {articles.map(article => (
            <Link to={`/news/${article.id}`} className="news-list-item-link" key={article.id}>
              <div className="news-list-item">
                <div className="news-list-image">
                  <img src={article.image} alt={article.title} />
                </div>
                <div className="news-list-content">
                  <h3 className="news-list-title">{article.title.toUpperCase()}</h3>
                  <div className="news-list-meta">
                    <span className="news-list-date">{article.date}</span>
                    <span className="separator">|</span>
                    <span className="news-list-category">{article.tags.join(', ')}</span>
                  </div>
                  <p className="news-list-summary">{article.summary}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const featured = articles.find(a => a.featured) || articles[0];
  const secondaryNews = articles.filter(a => a.id !== featured?.id).slice(0, 4);

  return (
    <div className="news-component-wrapper">

      <div className="section-header">
        <h2 className="section-title">LATEST NEWS</h2>
        <Link to="/news" className="view-all">BROWSE ALL &gt;</Link>
      </div>

      {featured && (
        <Link to={`/news/${featured.id}`} className="featured-news-link">
          <div className="featured-news-card">
            <div
              className="featured-image-placeholder"
              style={{ backgroundImage: `url(${featured.image})` }}
            >
              <div className="featured-overlay">
                <div className="featured-content">
                  <h2 className="featured-title">{featured.title}</h2>
                  <div className="featured-meta">
                    <span><Calendar size={14} /> {featured.date}</span>
                    <span className="separator">|</span>
                    <span className="featured-category">{featured.tags.join(', ')}</span>
                  </div>
                  <p className="featured-summary">
                    {featured.summary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Link>
      )}

      <div className="secondary-news-grid">
        {secondaryNews.map(article => (
          <Link to={`/news/${article.id}`} className="secondary-news-item-link" key={article.id}>
            <div className="secondary-news-item">
              <div className="news-thumb-wrapper">
                <div
                  className="news-thumb-placeholder"
                  style={{ backgroundImage: `url(${article.image})`, backgroundSize: 'cover' }}
                ></div>
              </div>
              <div className="news-info">
                <h3>{article.title}</h3>
                <div className="news-meta">
                  <span className="news-date">{article.date}</span>
                  <span className="separator">|</span>
                  <span className="news-cat">{article.tags[0]}</span>
                </div>
                <p className="news-summary">{article.summary}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

    </div>
  )
}
