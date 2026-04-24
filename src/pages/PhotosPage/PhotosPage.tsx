import './PhotosPage.css'
import { Heart } from 'lucide-react'
import { useEffect } from 'react'

interface HabboPhoto {
  id: string;
  url: string;
  username: string;
  avatarUsername: string;
  date: string;
  likes: number;
}

const HABBO_PHOTOS: HabboPhoto[] = [
  {
    id: '1',
    url: 'https://habbo-stories-content.s3.amazonaws.com/servercamera/purchased/hhus/p-30652772-1777036689811.png',
    username: 'kokoyo',
    avatarUsername: 'kokoyo',
    date: '4/24/26',
    likes: 12
  },
  {
    id: '2',
    url: 'https://habbo-stories-content.s3.amazonaws.com/servercamera/purchased/hhus/p-30658587-1777035798671.png',
    username: 'Uncaring',
    avatarUsername: 'Uncaring',
    date: '4/24/26',
    likes: 45
  },
  {
    id: '3',
    url: 'https://habbo-stories-content.s3.amazonaws.com/servercamera/purchased/hhus/p-57594977-1777035054753.png',
    username: ',Tiffany_Co.',
    avatarUsername: '%2CTiffany_Co.',
    date: '4/24/26',
    likes: 23
  },
  {
    id: '4',
    url: 'https://habbo-stories-content.s3.amazonaws.com/servercamera/purchased/hhus/p-63525581-1777034563679.png',
    username: 'Cupid',
    avatarUsername: 'Cupid',
    date: '4/24/26',
    likes: 89
  }
];

export default function PhotosPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getAvatarUrl = (avatarUsername: string) => {
    return `https://www.habbo.com/habbo-imaging/avatarimage?user=${avatarUsername}&headonly=1&size=b&gesture=sml&direction=2&head_direction=2&action=std`;
  };

  return (
    <div className="photos-page">
      <div className="photos-hero">
        <div className="photos-hero-container">
          <div className="photos-hero-left">
            <img src="https://images.habbo.com/c_images/WhatIsHabbo/ill_15.png" alt="Isometric Habbo" className="hero-iso-img" />
          </div>
          <div className="photos-hero-right">
            <h1>PHOTOS FROM HABBO</h1>
            <p>Have a look at some of the great moments captured by Habbos around the hotel.</p>
            <div className="hero-divider"></div>
          </div>
        </div>
      </div>

      <div className="photos-grid-section">
        <div className="main-container">
          <div className="photos-grid-four">
            {HABBO_PHOTOS.map(photo => (
              <div className="photo-card" key={photo.id}>
                <div className="photo-main-img">
                  <img src={photo.url} alt={`Captured by ${photo.username}`} />
                  <div className="photo-overlay">
                    <span className="photo-date">{photo.date}</span>
                    <div className="photo-likes">
                      Like {photo.likes} <Heart size={14} fill="#fff" />
                    </div>
                  </div>
                </div>
                <div className="photo-footer">
                  <div className="photo-user-avatar-head">
                    <img src={getAvatarUrl(photo.avatarUsername)} alt={photo.username} />
                  </div>
                  <span className="photo-username">{photo.username}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  )
}
