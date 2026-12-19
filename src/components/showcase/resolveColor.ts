export type Rgba = [number, number, number, number];

let pixel: CanvasRenderingContext2D | null = null;

export const resolveColor = (host: HTMLElement, value: string): Rgba => {
  if (value.startsWith("var(")) {
    const varName = value.slice(4, -1).trim();
    const resolved = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
    if (resolved) value = resolved;
  }

  const probe = document.createElement("div");
  probe.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;color:${value}`;
  host.appendChild(probe);
  const computed = getComputedStyle(probe).color;
  probe.remove();

  if (!pixel) {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    pixel = canvas.getContext("2d", { willReadFrequently: true });
  }
  if (!pixel) return [36, 71, 214, 1];

  pixel.clearRect(0, 0, 1, 1);
  pixel.fillStyle = computed || "#2447d6";
  pixel.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = pixel.getImageData(0, 0, 1, 1).data;
  return [r, g, b, a / 255];
};

export const rgba = ([r, g, b, a]: Rgba) => `rgba(${r},${g},${b},${a})`;
