import './Footer.css'
import { LifeBuoy, Rss } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-divider"></div>

        <div className="footer-row main-row">
          <div className="footer-left">
            <p className="copyright">© <a href="https://github.com/alfredsaveron/habbo-concept" target="_blank" rel="noopener noreferrer" className="footer-brand-link">HabboConcept</a> 2026. All rights reserved.</p>
          </div>
          <div className="footer-right">
            <div className="social-links">
              <a href="#" className="social-icon" aria-label="Support">
                <LifeBuoy size={18} />
              </a>
              <a href="#" className="social-icon" aria-label="RSS">
                <Rss size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-row disclaimer-row">
          <p className="disclaimer">
            <a href="https://github.com/alfredsaveron/habbo-concept" target="_blank" rel="noopener noreferrer" className="footer-brand-link">HabboConcept</a> is not affiliated with, sponsored by, or otherwise approved by Sulake Oy.
            This is a non-commercial web design concept created for demonstration purposes.
          </p>
        </div>

      </div>
    </footer>
  )
}
