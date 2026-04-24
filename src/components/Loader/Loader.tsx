import './Loader.css'
import mainLogo from '../../assets/mainlogo.png'

interface LoaderProps {
  isFading: boolean;
}

export default function Loader({ isFading }: LoaderProps) {
  return (
    <div className={`page-loader ${isFading ? 'loader-fade-out' : ''}`}>
      <div className="loader-content">
        <div className="loader-logo">
          <img src={mainLogo} alt="HabboConcept Logo" />
        </div>
        <div className="loader-bar-container">
          <div className="loader-bar-fill"></div>
        </div>
        <span className="loader-text">Whoop Loading...</span>
      </div>
    </div>
  )
}
