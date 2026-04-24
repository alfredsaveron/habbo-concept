import './MainContent.css'
import { ShieldCheck, Clock, ExternalLink, Info } from 'lucide-react'
import News from '../News/News'
import { useEffect, useState } from 'react'

interface Badge {
  id: number;
  code: string;
  name: string;
  url_habbo: string;
  created_at: string;
}

export default function MainContent() {
  const [badges, setBadges] = useState<Badge[]>([]);

  useEffect(() => {
    fetch(`https://www.habboassets.com/api/v1/badges?limit=6&order=desc&t=${Date.now()}`)
      .then(res => res.json())
      .then(data => {
        if (data && data.badges) {
          setBadges(data.badges);
        }
      })
      .catch(err => console.error('Error fetching badges:', err));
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
    const diffInWeeks = Math.floor(diffInDays / 7);
    if (diffInWeeks < 4) return `${diffInWeeks} week${diffInWeeks > 1 ? 's' : ''} ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="main-content">
      <div className="main-container">

        <div className="content-left">
          <News />

          <div className="section-header" style={{ marginTop: '40px' }}>
            <h2 className="section-title">HABBO AVATARS</h2>
          </div>
          <div className="info-box avatar-info-box">
            <div className="info-flex-container">
              <div className="info-text-content">
                <p className="info-intro">
                  Habbo Avatars are the core centerpiece of the Habbo Collectibles ecosystem. Below you can find a list of official links and guides written in English that explain the steps you need to take to purchase and take advantage of your avatar:
                </p>
                <ul className="info-list">
                  <li>
                    <a href="https://help.habbox.game/hc/en-us/articles/13110539910429-How-do-I-create-a-MetaMask-wallet-" target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={14} /> Get an Ethereum wallet
                    </a>
                    <span> – also known as a MetaMask wallet – so you can buy, store and use Habbo Collectibles.</span>
                  </li>
                  <li>
                    <a href="https://ethereum.org/get-eth/" target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={14} /> Buy some ETH
                    </a>
                    <span> so that you can purchase a Habbo Avatar. Please note that MetaMask and cryptocurrency exchanges almost always require you to be 18+ to use them. Cryptocurrency also fluctuates in value, please do your own research before buying any.</span>
                  </li>
                  <li>
                    <a href="https://opensea.io/collection/habbo-avatars" target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={14} /> OpenSea
                    </a>
                    <span> – this is the preferred marketplace to purchase Habbo Avatars, Crafted Avatars, Habbo X Rooms and Habbo Portraits.</span>
                  </li>
                  <li>
                    <a href="https://help.habbox.game/hc/en-us/articles/13127183185437-Habbo-Avatars" target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={14} /> How to use your avatar in Habbo
                    </a>
                    <span> – a guide showing how to use your avatar.</span>
                  </li>
                  <li>
                    <a href="https://nft.habbo.com/credits/" target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={14} /> Emeralds
                    </a>
                    <span> – you accumulate these automatically after you connect the wallet that contains your avatar to Immutable. They can be spent on many different things inside the Habbo Collectibles ecosystem.</span>
                  </li>
                </ul>
              </div>
              <div className="info-image-content">
                <img src="https://images.habbo.com/c_images/nft/nft_avatars.png" alt="Habbo Avatars" className="avatar-side-img" />
              </div>
            </div>
          </div>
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

          <div className="section-header" style={{ marginTop: '30px' }}>
            <h2 className="section-title">SOCIAL MEDIA</h2>
          </div>
          <div className="sidebar-box social-sidebar-box">
            <div className="social-sidebar-grid">
              <a href="https://www.facebook.com/Habbo" target="_blank" rel="noopener noreferrer" className="social-sidebar-item fb">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://twitter.com/Habbo" target="_blank" rel="noopener noreferrer" className="social-sidebar-item twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="https://www.youtube.com/user/Habbo" target="_blank" rel="noopener noreferrer" className="social-sidebar-item youtube">
                <i className="fab fa-youtube"></i>
              </a>
              <a href="https://www.instagram.com/habboofficial" target="_blank" rel="noopener noreferrer" className="social-sidebar-item instagram">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}
