import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getAllNews } from '../../services/NewsService'
import type { NewsArticle } from '../../services/NewsService'
import ReactMarkdown from 'react-markdown'
import { Calendar, ChevronLeft } from 'lucide-react'
import './NewsDetail.css'

export default function NewsDetail() {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<NewsArticle | null>(null);

  useEffect(() => {
    const allNews = getAllNews();
    const found = allNews.find(a => a.id === id);
    setArticle(found || null);
    window.scrollTo(0, 0);
  }, [id]);

  if (!article) {
    return (
      <div className="news-detail-container error">
        <h2>Article not found</h2>
        <Link to="/news" className="back-link"><ChevronLeft size={16} /> Back to News</Link>
      </div>
    );
  }

  return (
    <div className="news-detail-page">

      <div className="news-detail-hero">
        <div className="news-container">
          <div className="featured-news-card detail-hero-card">
            <div
              className="featured-image-placeholder"
              style={{ backgroundImage: `url(${article.image})` }}
            >
              <div className="featured-overlay">
                <div className="featured-content">
                  <h2 className="featured-title">{article.title}</h2>
                  <div className="featured-meta">
                    <span><Calendar size={14} /> {article.date}</span>
                    <span className="separator">|</span>
                    <span className="featured-category">{article.tags.join(', ')}</span>
                  </div>
                  <p className="featured-summary">
                    {article.summary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="news-detail-content-wrapper">
        <div className="news-container">
          <div className="news-detail-main">

            <h1 className="article-main-title">{article.title}</h1>

            <div className="markdown-content">
              <ReactMarkdown>{article.content}</ReactMarkdown>
            </div>

            <div className="news-detail-footer">
              <div className="dotted-separator"></div>
              <Link to="/news" className="back-link"><ChevronLeft size={16} /> BACK TO LATEST NEWS</Link>
            </div>

          </div>
        </div>
      </div>

    </div>
  )
}
