import type { ClickResult, CalibrationResult, LinearFit, TargetPoint } from '../types';

export function generateGrid(gridSize: number): TargetPoint[] {
  const targets: TargetPoint[] = [];
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      targets.push({
        id: row * gridSize + col,
        expectedX: ((col + 1) / (gridSize + 1)) * vw,
        expectedY: ((row + 1) / (gridSize + 1)) * vh,
      });
    }
  }

  return targets;
}

export function buildClickResult(
  target: TargetPoint,
  event: Pick<MouseEvent, 'screenX' | 'screenY' | 'clientX' | 'clientY'>,
): ClickResult {
  // Derive viewport-to-screen translation from the event itself
  const toScreenX = event.screenX - event.clientX;
  const toScreenY = event.screenY - event.clientY;

  const expectedScreenX = target.expectedX + toScreenX;
  const expectedScreenY = target.expectedY + toScreenY;

  return {
    targetId: target.id,
    expectedX: expectedScreenX,
    expectedY: expectedScreenY,
    actualX: event.screenX,
    actualY: event.screenY,
    offsetX: event.screenX - expectedScreenX,
    offsetY: event.screenY - expectedScreenY,
  };
}

/**
 * Least-squares linear regression: actual = scale * expected + offset
 */
function linearRegression(
  expected: number[],
  actual: number[],
): LinearFit {
  const n = expected.length;
  if (n === 0) return { scale: 1, offset: 0 };

  let sumE = 0, sumA = 0, sumEE = 0, sumEA = 0;
  for (let i = 0; i < n; i++) {
    sumE += expected[i];
    sumA += actual[i];
    sumEE += expected[i] * expected[i];
    sumEA += expected[i] * actual[i];
  }

  const denom = n * sumEE - sumE * sumE;
  if (Math.abs(denom) < 1e-10) return { scale: 1, offset: sumA / n };

  const scale = (n * sumEA - sumE * sumA) / denom;
  const offset = (sumA - scale * sumE) / n;
  return { scale, offset };
}

export function buildCalibrationResult(clicks: ClickResult[]): CalibrationResult {
  const sumX = clicks.reduce((acc, c) => acc + c.offsetX, 0);
  const sumY = clicks.reduce((acc, c) => acc + c.offsetY, 0);

  const expectedXs = clicks.map((c) => c.expectedX);
  const actualXs = clicks.map((c) => c.actualX);
  const expectedYs = clicks.map((c) => c.expectedY);
  const actualYs = clicks.map((c) => c.actualY);

  const fitX = linearRegression(expectedXs, actualXs);
  const fitY = linearRegression(expectedYs, actualYs);

  const sw = screen.width;
  const sh = screen.height;

  return {
    averageOffsetX: clicks.length ? sumX / clicks.length : 0,
    averageOffsetY: clicks.length ? sumY / clicks.length : 0,
    fitX,
    fitY,
    estimatedWidth: sw * fitX.scale,
    estimatedHeight: sh * fitY.scale,
    clicks,
    screenWidth: sw,
    screenHeight: sh,
    timestamp: new Date().toISOString(),
  };
}
