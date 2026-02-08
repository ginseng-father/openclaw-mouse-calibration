import { useState } from 'react';
import type { ClickResult } from './types';
import StartPage from './components/StartPage';
import CalibrationPage from './components/CalibrationPage';
import ResultsPage from './components/ResultsPage';

type Phase = 'start' | 'calibration' | 'results';

export default function App() {
  const [phase, setPhase] = useState<Phase>('start');
  const [gridSize, setGridSize] = useState(5);
  const [results, setResults] = useState<ClickResult[]>([]);

  const handleStart = (size: number) => {
    setGridSize(size);
    setResults([]);
    setPhase('calibration');
  };

  const handleCalibrationDone = (clicks: ClickResult[]) => {
    setResults(clicks);
    setPhase('results');
  };

  const handleRestart = () => {
    setResults([]);
    setPhase('start');
  };

  switch (phase) {
    case 'start':
      return <StartPage defaultGridSize={gridSize} onStart={handleStart} />;
    case 'calibration':
      return <CalibrationPage gridSize={gridSize} onDone={handleCalibrationDone} onCancel={handleRestart} />;
    case 'results':
      return <ResultsPage clicks={results} onRestart={handleRestart} />;
  }
}
