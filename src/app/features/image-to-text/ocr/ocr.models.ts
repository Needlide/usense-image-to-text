export interface BoundingBox {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface OcrBlock {
  text: string;
  bounding_box: BoundingBox;
}

export type OcrStatus = 'idle' | 'loading' | 'success' | 'error';

export class OcrError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = 'OcrError';
  }
}
