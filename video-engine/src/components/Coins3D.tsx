import {useCurrentFrame, useVideoConfig} from 'remotion';
import {C} from '../brand';
import {backOut, clamp, easeOut} from './anim';

const px = (x: number, y: number, W = 1080, H = 1920): [number, number, number] => [x - W / 2, H / 2 - y, 0];

/** A growing stack of 3D coins (revenue piling up). `start` coins are already there on frame 1, then one drops in
 *  every `everyS` seconds up to `max`. cx/baseY in page pixels. `redFromS` tints the stack red; `outS` shrinks it away. */
export const Coins3D: React.FC<{cx: number; baseY: number; start?: number; max?: number; everyS?: number; r?: number; h?: number; redFromS?: number; outS?: number}> =
  ({cx, baseY, start = 6, max = 16, everyS = 0.18, r = 78, h = 26, redFromS = 99, outS = 99}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps;
  const out = easeOut((t - outS) / 0.35); if (out >= 1) return null;
  const n = Math.min(max, start + Math.floor(t / everyS));
  const red = clamp((t - redFromS) / 0.3);
  const coins = [];
  for (let i = 0; i < n; i++) {
    const born = i < start ? -1 : (i - start + 1) * everyS;
    const drop = born < 0 ? 1 : backOut((t - born) / 0.25);
    const wob = 10 * Math.sin(i * 1.7);
    const [x, y] = px(cx + wob, baseY - i * (h + 4) - 220 * (1 - drop));
    const col = red > 0.5 ? C.red : '#d9a441';
    coins.push(
      <mesh key={i} position={[x, y, 60]} rotation={[0.38, t * 0.8 + i * 0.4, 0.05 * Math.sin(t * 2 + i)]} scale={1 - 0.5 * out}>
        <cylinderGeometry args={[r, r, h, 32]} />
        <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.18} metalness={0.6} roughness={0.3} />
      </mesh>);
  }
  return <>{coins}</>;
};
