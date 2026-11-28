import type { ResilienceSimulation } from "./resilienceSimulation.js";

export const resilienceArt = {
  strandsPerLayer: 42,
  ambientSpeed: 0.20,
  swellHeight: 0.042,
  crossWaveHeight: 0.014,
  displacementScale: 0.023,
  displacementCompression: 0.24,
  maximumPixelRatio: 1.75,
};

type Layer = {
  spine: readonly number[];
  spread: readonly number[];
  phase: number;
};

// The spines follow the horizon of each fold. Harmonics give successive
// strands different contours while preserving the continuity of each line.
const layers: readonly Layer[] = [
  {
    spine: [0.46, 0.47, 0.50, 0.54, 0.49, 0.45, 0.46, 0.25, 0.17, 0.15, 0.17],
    spread: [0.10, 0.24, 0.34, 0.28, 0.19, 0.17, 0.21, 0.18, 0.13, 0.12, 0.15],
    phase: 0.5,
  },
  {
    spine: [0.75, 0.68, 0.60, 0.53, 0.55, 0.61, 0.68, 0.72, 0.67, 0.55, 0.49],
    spread: [0.16, 0.20, 0.25, 0.25, 0.21, 0.22, 0.23, 0.22, 0.25, 0.20, 0.23],
    phase: 2.0,
  },
];

type Strand = {
  y: Float32Array;
  position: number;
  ink: "blue" | "warm" | "gold" | "light";
  opacity: number;
  width: number;
};

type StrandGroup = {
  phase: number;
  swell: Float32Array;
  crossWave: Float32Array;
  strands: Strand[];
};

type GradientStops = readonly (readonly [number, string])[];

const inkStops: Record<Strand["ink"], GradientStops> = {
  blue: [
    [0, "rgba(113, 149, 181, 0)"],
    [0.13, "rgba(113, 149, 181, 0.06)"],
    [0.32, "rgba(94, 136, 178, 0.30)"],
    [0.61, "rgba(61, 111, 160, 0.56)"],
    [0.86, "rgba(71, 118, 168, 0.60)"],
    [1, "rgba(99, 137, 176, 0.40)"],
  ],
  warm: [
    [0, "rgba(180, 131, 68, 0)"],
    [0.15, "rgba(180, 131, 68, 0.08)"],
    [0.34, "rgba(197, 145, 67, 0.28)"],
    [0.62, "rgba(201, 153, 72, 0.38)"],
    [0.85, "rgba(213, 164, 88, 0.36)"],
    [1, "rgba(213, 164, 88, 0.16)"],
  ],
  gold: [
    [0, "rgba(203, 152, 77, 0)"],
    [0.17, "rgba(203, 152, 77, 0.04)"],
    [0.34, "rgba(215, 160, 76, 0.46)"],
    [0.61, "rgba(226, 169, 79, 0.61)"],
    [0.84, "rgba(237, 184, 100, 0.72)"],
    [1, "rgba(204, 148, 66, 0.39)"],
  ],
  light: [
    [0, "rgba(255, 230, 180, 0)"],
    [0.22, "rgba(255, 230, 180, 0.14)"],
    [0.41, "rgba(255, 245, 215, 0.98)"],
    [0.66, "rgba(255, 234, 190, 0.98)"],
    [0.88, "rgba(255, 249, 229, 1)"],
    [1, "rgba(255, 241, 210, 0.63)"],
  ],
};

function spline(points: readonly number[], x: number) {
  const position = x * (points.length - 1);
  const index = Math.min(points.length - 2, Math.floor(position));
  const t = position - index;
  const a = points[Math.max(0, index - 1)];
  const b = points[index];
  const c = points[index + 1];
  const d = points[Math.min(points.length - 1, index + 2)];
  return b + 0.5 * t * (c - a
    + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
}

export class ResilienceRenderer {
  private width = 0;
  private height = 0;
  private sampleX = new Float32Array(0);
  private pixelX = new Float32Array(0);
  private groups: StrandGroup[] = [];
  private readonly gradients = new Map<Strand["ink"], CanvasGradient>();

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly context: CanvasRenderingContext2D,
    private readonly simulation: ResilienceSimulation,
  ) {}

  resize(width: number, height: number) {
    if (width < 2 || height < 2) return;
    const ratio = Math.min(window.devicePixelRatio || 1, resilienceArt.maximumPixelRatio);
    const pixelWidth = Math.round(width * ratio);
    const pixelHeight = Math.round(height * ratio);
    if (width === this.width && height === this.height
      && pixelWidth === this.canvas.width && pixelHeight === this.canvas.height) return;

    this.width = width;
    this.height = height;
    this.canvas.width = pixelWidth;
    this.canvas.height = pixelHeight;
    this.context.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
    this.context.lineJoin = "round";
    this.context.lineCap = "round";

    const samples = Math.min(148, Math.max(68, Math.round(width / 6)));
    this.sampleX = Float32Array.from({ length: samples }, (_, i) => i / (samples - 1));
    this.pixelX = this.sampleX.map(x => x * width);
    this.gradients.clear();

    for (const ink of Object.keys(inkStops) as Strand["ink"][]) {
      const gradient = this.context.createLinearGradient(0, 0, width, 0);
      for (const [at, color] of inkStops[ink]) gradient.addColorStop(at, color);
      this.gradients.set(ink, gradient);
    }

    this.groups = layers.map(layer => {
      const strands: Strand[] = [];
      for (let i = 0; i < resilienceArt.strandsPerLayer; i++) {
        const position = 2 * i / (resilienceArt.strandsPerLayer - 1) - 1;
        const profile = 1 - 0.7 * Math.abs(position) ** 2.6;
        const isWarm = Math.abs(position) < 0.19 || i % 13 === 0;
        strands.push(this.makeStrand(layer, position, isWarm ? "warm" : "blue", profile * (0.78 + 0.22 * Math.sin(i * 2.3) ** 2), 0.70));
      }
      strands.push(
        this.makeStrand(layer, -0.055, "gold", 0.42, 0.8),
        this.makeStrand(layer, 0, "gold", 0.76, 1.9),
        this.makeStrand(layer, 0, "light", 0.94, 0.92),
        this.makeStrand(layer, 0.057, "gold", 0.50, 0.8),
      );
      return {
        phase: layer.phase,
        swell: new Float32Array(samples),
        crossWave: new Float32Array(samples),
        strands,
      };
    });
  }

  draw(seconds?: number, rippleWeight = 0) {
    const { context, height, width, sampleX, pixelX } = this;
    if (!width || !height) return;
    const { ambientSpeed, swellHeight, crossWaveHeight, displacementScale, displacementCompression } = resilienceArt;
    const deform = rippleWeight * displacementScale;
    context.clearRect(0, 0, width, height);

    for (const { phase, swell, crossWave, strands } of this.groups) {
      if (seconds === undefined) {
        swell.fill(0);
        crossWave.fill(0);
      } else {
        // The two wave trains travel in opposite directions. Every strand in
        // a group shares their phase, so the crests move as a coherent surface.
        const ambientTime = seconds * ambientSpeed;
        const swellPhase = phase - ambientTime * 3.05;
        const crossPhase = -phase + ambientTime * 1.85;
        for (let i = 0; i < sampleX.length; i++) {
          const x = sampleX[i];
          swell[i] = swellHeight * Math.sin(12 * x + swellPhase);
          crossWave[i] = crossWaveHeight * Math.sin(21 * x + crossPhase);
        }
      }

      for (const strand of strands) {
        const gradient = this.gradients.get(strand.ink);
        if (!gradient) continue;
        context.strokeStyle = gradient;
        context.globalAlpha = strand.opacity;
        context.lineWidth = strand.width;
        context.beginPath();

        const swellAmount = 1 + 0.18 * strand.position;
        const crossAmount = 1 - 0.45 * strand.position;
        for (let i = 0; i < sampleX.length; i++) {
          const baseY = strand.y[i] + swell[i] * swellAmount + crossWave[i] * crossAmount;
          const wave = deform ? this.simulation.sample(sampleX[i], baseY) : 0;
          const ripple = deform * wave / (1 + displacementCompression * Math.abs(wave));
          const y = (baseY + ripple) * height;
          if (i === 0) context.moveTo(pixelX[i], y);
          else context.lineTo(pixelX[i], y);
        }

        context.stroke();
      }
    }
    context.globalAlpha = 1;
  }

  private makeStrand(layer: Layer, position: number, ink: Strand["ink"], opacity: number, width: number): Strand {
    const y = this.sampleX.map(x => {
      const shiftedX = x + 0.09 * position * Math.sin(Math.PI * x);
      const spine = spline(layer.spine, shiftedX);
      const spread = spline(layer.spread, shiftedX);
      const fold = 0.050 * Math.sin(x * 8.8 + position * 2.6 + layer.phase)
        + 0.027 * Math.sin(x * 16.3 - position * 2.4 - layer.phase);
      const shoulder = 0.047 * Math.sin(x * 10.4 + layer.phase) * position ** 2;
      return spine + position * (spread + fold) + shoulder;
    });
    return { y, position, ink, opacity, width };
  }
}
