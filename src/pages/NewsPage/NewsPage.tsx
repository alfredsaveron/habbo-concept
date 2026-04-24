import './NewsPage.css'
import News from '../../components/News/News'
import { ShieldCheck, Clock, Info } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getAllNews } from '../../services/NewsService'

interface Badge {
  id: number;
  code: string;
  name: string;
  url_habbo: string;
  created_at: string;
}

export default function NewsPage() {
  const [badges, setBadges] = useState<Badge[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  useEffect(() => {
    fetch(`https://www.habboassets.com/api/v1/badges?limit=6&order=desc&t=${Date.now()}`)
      .then(res => res.json())
      .then(data => {
        if (data && data.badges) {
          setBadges(data.badges);
        }
      })
      .catch(err => console.error('Error fetching badges:', err));

    const allNews = getAllNews();
    const allTags = new Set<string>();
    allNews.forEach(article => {
      article.tags.forEach(tag => allTags.add(tag));
    });
    setTags(Array.from(allTags));

    window.scrollTo(0, 0);
  }, []);

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    if (diffInSeconds < 60) return 'Just now';
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="news-page-layout">
      <div className="main-container">

        <div className="content-left">

          <div className="tag-filter-container">
            <span className="tag-filter-label">Show me news about:</span>
            <div className="tag-filter-bar">
              <button
                className={`tag-button ${selectedTag === null ? 'active' : ''}`}
                onClick={() => setSelectedTag(null)}
              >
                Everything
              </button>
              {tags.map(tag => (
                <button
                  key={tag}
                  className={`tag-button ${selectedTag === tag ? 'active' : ''}`}
                  onClick={() => setSelectedTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="section-header" style={{ marginTop: '30px' }}>
            <h2 className="section-title">
              {selectedTag ? `NEWS: ${selectedTag.toUpperCase()}` : 'LATEST NEWS'}
            </h2>
          </div>

          <News variant="list" filterTag={selectedTag} />
        </div>

        <div className="content-right">
          <div className="section-header">
            <h2 className="section-title">SAFETY TIPS</h2>
          </div>
          <div className="sidebar-box safety-box">
            <div className="safety-icon-wrapper">
              <ShieldCheck size={32} color="#4ade80" />
            </div>
            <p className="safety-text">
              Protect yourself with awareness! <a href="https://www.habbo.com/playing-habbo/safety" target="_blank" rel="noopener noreferrer">Learn how</a> to stay safe on the internet.
            </p>
          </div>

          <div className="section-header" style={{ marginTop: '30px' }}>
            <h2 className="section-title">RECENT BADGES</h2>
          </div>
          <div className="badges-sidebar-container">
            <div className="badges-list">
              {badges.map(badge => (
                <div className="badge-item" key={badge.id}>
                  <div className="badge-icon-box">
                    <img src={badge.url_habbo} alt={badge.code} />
                  </div>
                  <div className="badge-details">
                    <div className="badge-name-row">
                      <span className="badge-name">{badge.name.trim()}</span>
                      <span className="badge-tag">COM</span>
                    </div>
                    <div className="badge-time">
                      <Clock size={12} /> {formatTimeAgo(badge.created_at)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="section-header" style={{ marginTop: '30px' }}>
            <h2 className="section-title">PARENTS' GUIDE</h2>
          </div>
          <div className="sidebar-box parents-box">
            <div className="safety-icon-wrapper">
              <Info size={32} color="#4cbfe8" />
            </div>
            <p className="parents-text">
              Curious about the tools that ensure our users can have fun in a safe environment? 
              See our <a href="https://help.habbo.com/hc/en-us/sections/204788228-Information-for-Parents" target="_blank" rel="noopener noreferrer">Parents' Guide</a>.
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}
