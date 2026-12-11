import { createAsset, type Asset, type Project } from '../src/core/project.js';

export function rgbaBlocks(w: number, h: number, colors: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const c = i % colors;
    out[i * 4] = (c * 37) & 0xff;
    out[i * 4 + 1] = (c * 91) & 0xff;
    out[i * 4 + 2] = (c * 143) & 0xff;
    out[i * 4 + 3] = 255;
  }
  return out;
}

export function addAsset(project: Project, name: string, w = 64, h = 64, colors = 8): Asset {
  const asset = createAsset(name, w, h, rgbaBlocks(w, h, colors), project);
  project.assets.push(asset);
  return asset;
}
