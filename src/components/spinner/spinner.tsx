import type {JSX} from 'react';

function Spinner(): JSX.Element {
  return (
    <div
      role="status"
      aria-label="Loading"
      style={{display: 'flex', justifyContent: 'center', padding: '100px 0'}}
    >
      <svg width="48" height="48" viewBox="0 0 50 50">
        <circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="#4481c3"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="90 150"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 25 25"
            to="360 25 25"
            dur="1s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>
    </div>
  );
}

export default Spinner;
