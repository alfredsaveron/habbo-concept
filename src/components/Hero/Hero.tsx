import './Hero.css'

export default function Hero() {
  return (
    <header className="hero-banner">
      <div className="hero-banner-container">

        <div className="banner-left">
          <img src="/src/assets/mainlogo.png" alt="HabboConcept" className="banner-logo" />
        </div>

        <div className="banner-right">
          <button className="btn-register-green">
            + Join for free!
          </button>
        </div>

      </div>
    </header>
  )
}
