import type { NormalizedLandmark } from '@mediapipe/tasks-vision';

/** A small exponential landmark smoother; it keeps fast movements responsive while removing camera jitter. */
export class LandmarkSmoother {
  private previous: NormalizedLandmark[] | null = null;

  update(next: NormalizedLandmark[] | null): NormalizedLandmark[] | null {
    if (!next || next.length === 0) {
      this.previous = null;
      return null;
    }
    const alpha = 0.38;
    const smoothed = next.map((point, index) => {
      const prior = this.previous?.[index];
      if (!prior) return { ...point };
      return {
        ...point,
        x: prior.x + (point.x - prior.x) * alpha,
        y: prior.y + (point.y - prior.y) * alpha,
        z: prior.z + (point.z - prior.z) * alpha,
        visibility: prior.visibility + (point.visibility - prior.visibility) * alpha,
        ...(point.presence !== undefined && prior.presence !== undefined
          ? { presence: prior.presence + (point.presence - prior.presence) * alpha }
          : {}),
      };
    });
    this.previous = smoothed;
    return smoothed;
  }

  reset(): void {
    this.previous = null;
  }
}
