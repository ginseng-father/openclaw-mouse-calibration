import { useState } from 'react';
import styles from './StartPage.module.css';

interface Props {
  defaultGridSize: number;
  onStart: (gridSize: number) => void;
}

export default function StartPage({ defaultGridSize, onStart }: Props) {
  const [gridSize, setGridSize] = useState(defaultGridSize);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>OpenClaw Mouse Calibration</h1>
      <p className={styles.description}>
        This tool measures the offset between where you intend to click and where
        the click actually lands. A grid of targets will appear — click the center
        of each <strong style={{ color: '#4a6cf7' }}>blue target</strong> in order.
        Press <strong>Esc</strong> to cancel and return to this screen.
      </p>

      <div className={styles.info}>
        <span>Screen: {window.innerWidth} x {window.innerHeight}</span>
      </div>

      <div className={styles.settings}>
        <label className={styles.label}>
          Grid size:
          <select
            className={styles.select}
            value={gridSize}
            onChange={(e) => setGridSize(Number(e.target.value))}
          >
            {[2, 3, 4, 5, 6, 7].map((n) => (
              <option key={n} value={n}>
                {n}x{n} ({n * n} targets)
              </option>
            ))}
          </select>
        </label>
      </div>

      <button className={styles.button} onClick={() => onStart(gridSize)}>
        Start Calibration
      </button>
    </div>
  );
}
