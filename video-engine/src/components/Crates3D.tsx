import {useCurrentFrame, useVideoConfig} from 'remotion';
import {C} from '../brand';
import {clamp, easeOut} from './anim';

const px = (x: number, y: number, W = 1080, H = 1920): [number, number, number] => [x - W / 2, H / 2 - y, 0];

/** A stack of 3D cardboard cartons (unsold stock). Visible from frame 1; gentle frame-driven bob + slow turn.
 *  cx/top in page pixels. `redFromS` tints every carton red (stock turned into frozen cash). */
export const Crates3D: React.FC<{cx: number; top: number; cols?: number; rows?: number; size?: number; gap?: number; redFromS?: number; outS?: number}> =
  ({cx, top, cols = 6, rows = 4, size = 104, gap = 22, redFromS = 99, outS = 99}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps;
  const out = easeOut((t - outS) / 0.35); if (out >= 1) return null;
  const W = cols * size + (cols - 1) * gap; const x0 = cx - W / 2 + size / 2;
  const red = clamp((t - redFromS) / 0.3);
  const boxes = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c;
    const settle = easeOut((t + 0.25 - i * 0.012) / 0.35); // already ~settled on frame 1
    const [x, y] = px(x0 + c * (size + gap), top + size / 2 + r * (size + gap) - 40 * (1 - settle) + 6 * Math.sin(t * 2.2 + i * 0.9));
    const col = red > 0.5 && (i % 5 !== 2) ? C.red : '#b5773f';
    boxes.push(
      <group key={i} position={[x, y, 40]} rotation={[0.42, 0.62 + 0.08 * Math.sin(t * 1.1 + i), 0]} scale={1 - 0.4 * out}>
        <mesh><boxGeometry args={[size * 0.82, size * 0.82, size * 0.82]} />
          <meshStandardMaterial color={col} emissive={col} emissiveIntensity={red > 0.5 ? 0.25 : 0.08} roughness={0.75} metalness={0.05} /></mesh>
        <mesh position={[0, size * 0.415, 0]}><boxGeometry args={[size * 0.84, 3, size * 0.18]} />
          <meshStandardMaterial color={'#e9d3b0'} roughness={0.5} /></mesh>
      </group>);
  }
  return <>{boxes}</>;
};
