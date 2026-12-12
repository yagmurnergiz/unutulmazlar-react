
import { useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { RECORDS } from "@/data";
import type { RecordEntry } from "@/data/types";
import { useExperience } from "@/store/experienceStore";
import type { SceneParams } from "../director";
import { runtime, IDLE_SPIN } from "../runtime";
import { FORMAT, PLATTER_TOP } from "../media";
import { enterActive, selectIndex, wrapOffset } from "../selector";
import { Disc, type DiscHandle } from "./Disc";

export const FLOAT_POS = new THREE.Vector3(0, 1.9, 0.6);

/**
 * The frame of the active record while it floats, published every frame so
 * its sleeve can stay coplanar with it (the disc slides into its mouth).
 */
export const activeFrame = {
  position: new THREE.Vector3().copy(FLOAT_POS),
  quaternion: new THREE.Quaternion(),
  scale: 1,
};

const N = RECORDS.length;
const WINDOW = 3; // records mounted either side of the active one

/** Pose of a record on the invisible curved rail, `d` records from centre. */
function railPose(d: number, out: THREE.Vector3) {
  const a = Math.abs(d);
  out.set(3.5 * Math.sign(d) * Math.pow(a, 0.82), -0.04 * a * a, -1.55 * a - 0.28 * a * a);
  return out;
}

const _e = new THREE.Euler();
const _qFloat = new THREE.Quaternion();
const _qSeat = new THREE.Quaternion();
const _slide = new THREE.Vector3();
const _seat = new THREE.Vector3();
const _rail = new THREE.Vector3();

function RailRecord({ record, index, params }: { record: RecordEntry; index: number; params: SceneParams }) {
  const disc = useRef<DiscHandle>(null);
  const quality = useExperience((s) => s.quality);
  const reduced = useExperience((s) => s.reducedMotion);
  const touch = useExperience((s) => s.isTouch);
  const activeIndex = useExperience((s) => s.activeIndex);
  const isActive = index === activeIndex;
  const spec = FORMAT[record.media.format];
  const angle = useRef(index * 1.7);
  const pos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const h = disc.current;
    if (!h?.group) return;
    const s = runtime.seq;
    const t = state.clock.elapsedTime;
    const d = wrapOffset(index - (runtime.railPos + runtime.dragOffset), N);
    const a = Math.min(Math.abs(d), 2.6);

    // rail pose
    railPose(d, _rail);
    const retreat = isActive ? 0 : s.retreat;
    _rail.x *= 1 + retreat * 0.7;
    _rail.z -= retreat * 3.2;
    pos.copy(FLOAT_POS).add(_rail);

    const pointer = !(reduced || touch);
    const px = pointer ? runtime.pointer.x : 0;
    const py = pointer ? runtime.pointer.y : 0;
    const sway = reduced ? 0 : Math.sin(t * 0.21 + index) * 0.1;
    const yaw = -0.62 * Math.tanh(d);
    const tilt = isActive ? params.heroTilt : 0.36;
    _e.set(Math.PI / 2 - tilt + py * 0.06 * (1 - a * 0.3), yaw + sway + px * 0.1, 0, "YXZ");
    _qFloat.setFromEuler(_e);

    let scale = spec.display * (1 - 0.13 * Math.min(a, 2));
    let bright = Math.max(0, 1 - 0.36 * a) * (1 - retreat);

    if (isActive) {
      const k = s.seat;
      const e = k * k * (3 - 2 * k);
      // the slow float is part of the frame the sleeve shares, so the two never part
      pos.y += (reduced ? 0 : Math.sin(t * 0.37) * 0.035) * (1 - e);
      // publish the floating frame for the sleeve before seating blends it away
      activeFrame.position.copy(pos);
      activeFrame.quaternion.copy(_qFloat);
      activeFrame.scale = scale;

      _slide.set(s.vinylX, 0, 0).applyQuaternion(_qFloat);
      pos.add(_slide);
      _seat.set(0, PLATTER_TOP + spec.thickness / 2, 0);
      pos.lerp(_seat, e);
      pos.y += Math.sin(Math.PI * k) * 0.35;
      // leaving at KEEP DIGGING
      pos.z -= s.exit * 1.2;
      pos.y -= s.exit * 0.2;
      bright *= 1 - s.exit * 0.75;
      _qSeat.identity();
      h.group.quaternion.slerpQuaternions(_qFloat, _qSeat, e);
      scale = THREE.MathUtils.lerp(scale, 1, e);

      const target = runtime.targetSpin;
      const rate = target > runtime.spin ? 0.9 : 0.55;
      runtime.spin += (target - runtime.spin) * Math.min(1, dt * rate);
      angle.current -= runtime.spin * dt;
    } else {
      h.group.quaternion.copy(_qFloat);
      angle.current -= IDLE_SPIN * 0.6 * dt;
    }

    h.group.position.copy(pos);
    h.group.scale.setScalar(scale);
    h.spinner.rotation.y = angle.current;
    h.setBrightness(a > 2.55 ? 0 : bright);
  });

  const onClick = (e: ThreeEvent<MouseEvent>) => {
    const target = e.nativeEvent.target as HTMLElement | null;
    if (target?.closest("a,button,input,[data-no-3d]")) return;
    if (runtime.entry > 0.06 || performance.now() < runtime.dragGuardUntil) return;
    e.stopPropagation();
    if (isActive) enterActive();
    else selectIndex(index);
  };
  const onOver = () => {
    if (runtime.entry > 0.06) return;
    useExperience.getState().setCursorLabel(isActive ? "Enter" : "View");
  };
  const onOut = () => useExperience.getState().setCursorLabel("");

  return (
    <group onClick={onClick} onPointerOver={onOver} onPointerOut={onOut}>
      <Disc ref={disc} record={record} quality={quality} fine={isActive} />
    </group>
  );
}

/**
 * The archive as a physical rail of records. Only the active record and its
 * neighbours are mounted; textures for anything further away are never made.
 */
export function Selector({ params }: { params: SceneParams }) {
  const activeIndex = useExperience((s) => s.activeIndex);
  const indices = useMemo(() => {
    const out: number[] = [];
    for (let o = -WINDOW; o <= WINDOW; o++) out.push((((activeIndex + o) % N) + N) % N);
    return [...new Set(out)];
  }, [activeIndex]);

  return (
    <>
      {indices.map((i) => (
        <RailRecord key={RECORDS[i].slug} record={RECORDS[i]} index={i} params={params} />
      ))}
    </>
  );
}
