import './Loader.css'
import mainLogo from '../../assets/mainlogo.png'

interface LoaderProps {
  isFading: boolean;
  isInitial?: boolean;
}

export default function Loader({ isFading, isInitial = false }: LoaderProps) {
  const size = 44;
  const stroke = Math.max(2, size * 0.09);
  const r = (size - stroke) / 2;

  return (
    <div className={`page-fade-overlay ${isFading ? 'fade-out' : ''}`}>
      {isInitial ? (
        <div className="loader-logo-wrapper">
          <img src={mainLogo} alt="HabboConcept" className="loader-logo" />
        </div>
      ) : (
        <div className="loader-spinner-wrapper">
          <svg
            className="beui-spinner"
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke="#ffffff"
              strokeOpacity={0.2}
              strokeWidth={stroke}
            />
            <path
              d={`M ${size / 2} ${size / 2 - r} A ${r} ${r} 0 0 1 ${size / 2 + r} ${size / 2}`}
              fill="none"
              stroke="#ffffff"
              strokeWidth={stroke}
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}
    </div>
  )
}
