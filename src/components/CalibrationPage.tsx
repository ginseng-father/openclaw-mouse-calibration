import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ClickResult, TargetPoint } from '../types';
import { buildClickResult, generateGrid } from '../utils/calibration';
import Target from './Target';
import styles from './CalibrationPage.module.css';

interface Props {
  gridSize: number;
  onDone: (clicks: ClickResult[]) => void;
  onCancel: () => void;
}

export default function CalibrationPage({ gridSize, onDone, onCancel }: Props) {
  const targets = useMemo(() => generateGrid(gridSize), [gridSize]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const clicksRef = useRef<ClickResult[]>([]);

  const totalTargets = targets.length;
  const done = currentIndex >= totalTargets;

  const handleMouseDown = useCallback(
    (e: MouseEvent) => {
      if (done || e.button !== 0) return;
      const target = targets[currentIndex];
      const result = buildClickResult(target, e);
      clicksRef.current.push(result);
      setCurrentIndex((prev) => prev + 1);
    },
    [currentIndex, done, targets],
  );

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onCancel();
  }, [onCancel]);

  useEffect(() => {
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleMouseDown, handleKeyDown]);

  useEffect(() => {
    if (done) {
      onDone(clicksRef.current);
    }
  }, [done, onDone]);

  const targetState = (t: TargetPoint) => {
    if (t.id < currentIndex) return 'done' as const;
    if (t.id === currentIndex) return 'active' as const;
    return 'waiting' as const;
  };

  return (
    <div className={styles.container}>
      <div className={styles.hud}>
        {currentIndex}/{totalTargets}
      </div>
      {targets.map((t) => (
        <Target key={t.id} x={t.expectedX} y={t.expectedY} state={targetState(t)} />
      ))}
    </div>
  );
}
