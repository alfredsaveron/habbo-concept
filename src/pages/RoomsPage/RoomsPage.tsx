import './RoomsPage.css'
import { useEffect } from 'react'

interface HabboRoom {
  id: string;
  name: string;
  description: string;
  owner: string;
  avatarUsername: string;
  image: string;
}

const HABBO_ROOMS: HabboRoom[] = [
  {
    id: '1',
    name: '♡ Afk ♡ Lazy river ♡',
    description: '♡ Above 4500 achievement or hc',
    owner: 'LoveAngel',
    avatarUsername: 'LoveAngel',
    image: 'https://habbo-stories-content.s3.amazonaws.com/navigator-thumbnail/hhus/78502098.png'
  },
  {
    id: '2',
    name: 'Fastest Prize Counter by iPhone-15! 💡',
    description: 'PC is now LIVE!',
    owner: 'iPhone-15',
    avatarUsername: 'iPhone-15',
    image: 'https://habbo-stories-content.s3.amazonaws.com/navigator-thumbnail/hhus/80238277.png'
  },
  {
    id: '3',
    name: '× [HIA] ★ DAILY PAYING JOB ★ NEW BASE ★ sshopartyfbiun ×',
    description: "HABBO'S BIGGEST AGENCY! PAYS DAILY IN COINS! FREE HC! JOIN HABBOS BIGGEST COMMUNITY NOW!",
    owner: 'HIA.Founders',
    avatarUsername: 'HIA.Founders',
    image: 'https://habbo-stories-content.s3.amazonaws.com/navigator-thumbnail/hhus/78334940.png'
  },
  {
    id: '4',
    name: 'The Great Outdoors Bundle',
    description: 'Official Room',
    owner: 'Official Room',
    avatarUsername: 'Frank',
    image: 'https://habbo-stories-content.s3.amazonaws.com/navigator-thumbnail/hhus/80327065.png'
  }
];

export default function RoomsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getAvatarUrl = (avatarUsername: string) => {
    if (avatarUsername === 'Frank') {
      return 'https://www.habbo.com/habbo-imaging/avatarimage?user=Frank&headonly=1&size=b&gesture=sml&direction=2&head_direction=2&action=std';
    }
    return `https://www.habbo.com/habbo-imaging/avatarimage?user=${avatarUsername}&headonly=1&size=b&gesture=sml&direction=2&head_direction=2&action=std`;
  };

  return (
    <div className="rooms-page">

      <div className="rooms-hero">
        <div className="rooms-hero-container">
          <div className="rooms-hero-left">
            <img src="https://images.habbo.com/c_images/WhatIsHabbo/ill_16.png" alt="Isometric Habbo" className="hero-iso-img" />
          </div>
          <div className="rooms-hero-right">
            <h1>ROOM GALLERY</h1>
            <p>Check out some of the most popular rooms within Habbo right now!</p>
            <div className="hero-divider"></div>
          </div>
        </div>
      </div>

      <div className="rooms-list-section">
        <div className="main-container">
          <div className="rooms-vertical-list">
            {HABBO_ROOMS.map(room => (
              <div className="room-list-item" key={room.id}>
                <div className="room-list-thumb">
                  <img src={room.image} alt={room.name} />
                </div>
                <div className="room-list-content">
                  <h3 className="room-list-name">{room.name}</h3>
                  <p className="room-list-desc">{room.description}</p>

                  <div className="room-list-owner">
                    <div className="room-owner-avatar-small">
                      <img src={getAvatarUrl(room.avatarUsername)} alt={room.owner} />
                    </div>
                    <span className="room-owner-name">{room.owner}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  )
}
