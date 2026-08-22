import './FansitesPage.css'
import { ShieldCheck, Info, ExternalLink } from 'lucide-react'
import { useEffect } from 'react'

// Import assets
import habboxImg from '../../assets/habbox.png'
import fuusioImg from '../../assets/fuusio.png'
import ducketImg from '../../assets/ducket.png'

interface Fansite {
  name: string;
  url: string;
  image: string;
}

const FANSITES: Fansite[] = [
  {
    name: 'Habbox',
    url: 'https://habbox.com',
    image: habboxImg,
  },
  {
    name: 'FUUSIO',
    url: 'https://fuusio.net',
    image: fuusioImg,
  },
  {
    name: 'Ducket',
    url: 'https://ducket.net',
    image: ducketImg,
  }
];

export default function FansitesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="fansites-page">
      <div className="main-container">

        <div className="content-left">

          <div className="fansites-hero">
            <h1>OFFICIAL FANSITES</h1>
            <p className="hero-intro">Our official fansites at the moment are:</p>

            <div className="fansite-preview-grid">
              {FANSITES.map(site => (
                <div className="fansite-preview-card" key={site.name}>
                  <img src={site.image} alt={site.name} />
                  <div className="fansite-card-overlay">
                    <a href={site.url} target="_blank" rel="noopener noreferrer" className="visit-link">
                      <ExternalLink size={20} />
                      <span>{site.name}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <p className="hero-text" style={{ marginTop: '30px' }}>
              Every once in a while, we look for new official fansites - and when that happens
              we will publish a notification ingame, as well as post a News article on the front-page.
              You can check out our <a href="https://help.habbo.com/hc/en-us/articles/360011512480-Habbo-Fansite-Policy" target="_blank" rel="noopener noreferrer">Fansite Policy</a> for more information!
            </p>
            <p className="hero-disclaimer">
              Always remember to keep your Habbo login details completely separate, secure, and private. NEVER share your password or use your Habbo account credentials to register on any third-party fansites, forums, or external services. Sulake and Habbo staff members will never ask for your password.
            </p>
          </div>

        </div>

        <div className="content-right">

          <div className="section-header">
            <h2 className="section-title">SAFETY TIPS</h2>
          </div>
          <div className="sidebar-box safety-box">
            <div className="safety-icon-wrapper">
              <ShieldCheck size={32} color="#2E4D38" />
            </div>
            <p className="safety-text">
              Protect yourself with awareness! <a href="https://www.habbo.com/playing-habbo/safety" target="_blank" rel="noopener noreferrer">Learn how</a> to stay safe on the internet.
            </p>
          </div>

          <div className="section-header" style={{ marginTop: '30px' }}>
            <h2 className="section-title">PARENTS' GUIDE</h2>
          </div>
          <div className="sidebar-box parents-box">
            <div className="safety-icon-wrapper">
              <Info size={32} color="#2D4F5E" />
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
