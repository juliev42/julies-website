export const resiliencePhysics = {
  columns: 112,
  rows: 68,
  stepMs: 1000 / 60,
  coupling: 0.155,
  restoring: 0.0045,
  damping: 0.984,
};

/**
 * A damped wave on a rectangular lattice. Displacement is a visual metaphor
 * for deviation from equilibrium and has no physical units.
 */
export class ResilienceSimulation {
  readonly columns = resiliencePhysics.columns;
  readonly rows = resiliencePhysics.rows;
  private readonly displacement = new Float32Array(this.columns * this.rows);
  private readonly velocity = new Float32Array(this.columns * this.rows);

  reset() {
    this.displacement.fill(0);
    this.velocity.fill(0);
  }

  step() {
    const { columns, rows, displacement, velocity } = this;
    const { coupling, restoring, damping } = resiliencePhysics;

    // Update all velocities before moving any cells, so every neighbor is
    // sampled from the same point in time. The outer cells stay at equilibrium.
    for (let y = 1; y < rows - 1; y++) {
      const row = y * columns;
      for (let x = 1; x < columns - 1; x++) {
        const i = row + x;
        const value = displacement[i];
        const laplacian = displacement[i - 1] + displacement[i + 1]
          + displacement[i - columns] + displacement[i + columns] - 4 * value;
        velocity[i] = (velocity[i] + coupling * laplacian - restoring * value) * damping;
      }
    }

    for (let i = columns; i < displacement.length - columns; i++) {
      displacement[i] += velocity[i];
    }
  }

  disturb(normalizedX: number, normalizedY: number, strength: number, radius: number) {
    const { columns, rows, velocity } = this;
    const cx = normalizedX * (columns - 1);
    const cy = normalizedY * (rows - 1);
    const radiusSquared = radius * radius;
    const firstY = Math.max(1, Math.floor(cy - radius));
    const lastY = Math.min(rows - 2, Math.ceil(cy + radius));
    const firstX = Math.max(1, Math.floor(cx - radius));
    const lastX = Math.min(columns - 2, Math.ceil(cx + radius));

    for (let y = firstY; y <= lastY; y++) {
      const dy = y - cy;
      for (let x = firstX; x <= lastX; x++) {
        const dx = x - cx;
        const falloff = 1 - (dx * dx + dy * dy) / radiusSquared;
        if (falloff > 0) {
          const i = y * columns + x;
          velocity[i] = Math.max(-1.35, Math.min(1.35, velocity[i] + strength * falloff ** 2));
        }
      }
    }
  }

  // Normalized coordinates, bilinearly sampled between lattice points.
  sample(nx: number, ny: number) {
    const { columns, rows, displacement } = this;
    const x = Math.max(0, Math.min(columns - 1, nx * (columns - 1)));
    const y = Math.max(0, Math.min(rows - 1, ny * (rows - 1)));
    const column = Math.min(columns - 2, Math.floor(x));
    const row = Math.min(rows - 2, Math.floor(y));
    const i = row * columns + column;
    const fx = x - column;
    const fy = y - row;
    const top = displacement[i] + (displacement[i + 1] - displacement[i]) * fx;
    const bottom = displacement[i + columns]
      + (displacement[i + columns + 1] - displacement[i + columns]) * fx;
    return top + (bottom - top) * fy;
  }
}
