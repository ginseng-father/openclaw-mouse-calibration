export interface TargetPoint {
  id: number;
  expectedX: number;
  expectedY: number;
}

export interface ClickResult {
  targetId: number;
  expectedX: number;
  expectedY: number;
  actualX: number;
  actualY: number;
  offsetX: number;
  offsetY: number;
}

export interface LinearFit {
  scale: number;
  offset: number;
}

export interface CalibrationResult {
  averageOffsetX: number;
  averageOffsetY: number;
  fitX: LinearFit;
  fitY: LinearFit;
  estimatedWidth: number;
  estimatedHeight: number;
  clicks: ClickResult[];
  screenWidth: number;
  screenHeight: number;
  timestamp: string;
}
