import { useMemo, useState } from 'react';
import type { ClickResult } from '../types';
import { buildCalibrationResult } from '../utils/calibration';
import styles from './ResultsPage.module.css';

interface Props {
  clicks: ClickResult[];
  onRestart: () => void;
}

export default function ResultsPage({ clicks, onRestart }: Props) {
  const result = useMemo(() => buildCalibrationResult(clicks), [clicks]);
  const [copied, setCopied] = useState(false);

  const round2 = (v: number) => Math.round(v * 100) / 100;
  const round4 = (v: number) => Math.round(v * 10000) / 10000;

  const json = JSON.stringify(
    {
      averageOffsetX: round2(result.averageOffsetX),
      averageOffsetY: round2(result.averageOffsetY),
      scaleX: round4(result.fitX.scale),
      scaleY: round4(result.fitY.scale),
      fittedOffsetX: round2(result.fitX.offset),
      fittedOffsetY: round2(result.fitY.offset),
      estimatedResolution: `${Math.round(result.estimatedWidth)}x${Math.round(result.estimatedHeight)}`,
      screenWidth: result.screenWidth,
      screenHeight: result.screenHeight,
      timestamp: result.timestamp,
    },
    null,
    2,
  );

  const handleCopy = async () => {
    await navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Calibration Results</h1>

      <div className={styles.summary}>
        <div>
          Average Offset: X={result.averageOffsetX.toFixed(2)}px, Y=
          {result.averageOffsetY.toFixed(2)}px
        </div>
        <div>
          Scale: X={result.fitX.scale.toFixed(4)}, Y={result.fitY.scale.toFixed(4)}
        </div>
        <div>
          Estimated Resolution: {Math.round(result.estimatedWidth)}x
          {Math.round(result.estimatedHeight)} (actual: {result.screenWidth}x
          {result.screenHeight})
        </div>
      </div>

      <div className={styles.jsonSection}>
        <pre className={styles.json}>{json}</pre>
        <button className={styles.copyBtn} onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy JSON'}
        </button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>#</th>
              <th>Expected (screen)</th>
              <th>Actual (screen)</th>
              <th>Offset X</th>
              <th>Offset Y</th>
            </tr>
          </thead>
          <tbody>
            {clicks.map((c, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>
                  {c.expectedX.toFixed(0)}, {c.expectedY.toFixed(0)}
                </td>
                <td>
                  {c.actualX.toFixed(0)}, {c.actualY.toFixed(0)}
                </td>
                <td className={styles.offset}>{c.offsetX.toFixed(1)}</td>
                <td className={styles.offset}>{c.offsetY.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button className={styles.retryBtn} onClick={onRestart}>
        Retry
      </button>
    </div>
  );
}
