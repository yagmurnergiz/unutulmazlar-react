
import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { useExperience } from "@/store/experienceStore";
import { getRecord, getDigList } from "@/data";
import type { RecordEntry } from "@/data/types";
import { createParams } from "./director";
import { completeTask } from "./loading";
import { CameraRig } from "./scene/CameraRig";
import { LightingRig } from "./scene/LightingRig";
import { Selector } from "./scene/Selector";
import { ActiveSleeve } from "./scene/ActiveSleeve";
import { Turntable } from "./scene/Turntable";
import { Gramophone } from "./scene/Gramophone";
import { ArtistPortrait } from "./scene/ArtistPortrait";
import { EraEnvironment } from "./scene/EraEnvironment";
import { DiscoveryShelf } from "./scene/DiscoveryShelf";
import { Floor } from "./scene/Floor";
import { DebugStats } from "./scene/DebugStats";

/** Compiles every shader before the reveal so the first scroll never stutters. */
function Precompile() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const done = useRef(false);
  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      // everything visible for the compile pass, then restore
      const hidden: THREE.Object3D[] = [];
      scene.traverse((o) => {
        if (!o.visible) {
          hidden.push(o);
          o.visible = true;
        }
      });
      try {
        await gl.compileAsync(scene, camera);
      } catch {
        gl.compile(scene, camera);
      }
      hidden.forEach((o) => (o.visible = false));
      if (!cancelled) completeTask("shaders");
    };
    // give the environment one frame to render its cube map first
    const id = requestAnimationFrame(() => void run());
    return () => {
      cancelled = true;
      cancelAnimationFrame(id);
    };
  }, [gl, scene, camera]);
  useFrame(() => {
    if (!done.current) {
      done.current = true;
      completeTask("frame");
    }
  });
  return null;
}

function SceneRoot({ record, digList }: { record: RecordEntry; digList: RecordEntry[] }) {
  const quality = useExperience((s) => s.quality);
  const reduced = useExperience((s) => s.reducedMotion);
  const params = useMemo(() => createParams(), []);
  const debug = useMemo(() => typeof window !== "undefined" && new URLSearchParams(window.location.search).has("debug"), []);

  useEffect(() => {
    completeTask("textures");
  }, []);

  return (
    <>
      <CameraRig params={params} />
      <LightingRig params={params} world={record.world} quality={quality} />
      <Floor params={params} />
      <Selector params={params} />
      <ActiveSleeve record={record} quality={quality} />
      <Turntable quality={quality} params={params} />
      <Gramophone quality={quality} params={params} />
      <ArtistPortrait record={record} params={params} quality={quality} />
      <EraEnvironment key={record.slug} era={record.era} params={params} quality={quality} reducedMotion={reduced} />
      <DiscoveryShelf records={digList} params={params} />
      <Precompile />
      {debug && <DebugStats />}
    </>
  );
}
class WebGLBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err: unknown) {
    console.warn("[stage] WebGL scene failed, falling back to the HTML archive", err);
    useExperience.getState().setWebGL("failed");
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Whether this browser can create a WebGL context at all. Answered once and
 * the probe context is released immediately: browsers cap live contexts and
 * drop the OLDEST one (the real scene) when the cap is exceeded.
 */
let webglSupport: boolean | null = null;
export function supportsWebGL(): boolean {
  if (webglSupport !== null) return webglSupport;
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") ?? c.getContext("webgl")) as WebGLRenderingContext | null;
    webglSupport = Boolean(gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

export default function Stage() {
  const slug = useExperience((s) => s.activeSlug);
  const active = useExperience((s) => s.stageActive);
  const quality = useExperience((s) => s.quality);
  const record = slug ? getRecord(slug) : undefined;
  const digList = useMemo(() => (record ? getDigList(record) : []), [record]);
  const dprCap = quality === "high" ? 2 : quality === "medium" ? 1.5 : 1.25;
  const eventSource = useRef<HTMLElement | null>(null);
  // bumping the generation remounts <Canvas>, which creates a brand-new context
  const [generation, setGeneration] = useState(0);
  const losses = useRef<number[]>([]);
  const onLost = () => {
    const now = performance.now();
    losses.current = losses.current.filter((t) => now - t < 60000).concat(now);
    if (losses.current.length > 3) {
      // lost over and over within a minute: this device cannot hold a context; use the HTML archive
      console.warn("[stage] WebGL context keeps being lost; falling back to the HTML archive");
      useExperience.getState().setWebGL("failed");
      return;
    }
    console.warn("[stage] WebGL context lost; rebuilding the scene");
    window.setTimeout(() => setGeneration((g) => g + 1), 400);
  };
  if (typeof document !== "undefined" && !eventSource.current) eventSource.current = document.getElementById("app-root");

  if (!record) return null;
  return (
    <div className="stage" aria-hidden="true" data-active={active ? "true" : "false"}>
      <WebGLBoundary>
        <Canvas
          key={generation}
          dpr={[1, dprCap]}
          frameloop={active ? "always" : "never"}
          eventSource={eventSource.current ?? undefined}
          eventPrefix="client"
          gl={{ antialias: quality !== "low", alpha: true, powerPreference: "high-performance", stencil: false }}
          camera={{ position: [0, 2, 14], fov: 26, near: 0.1, far: 80 }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
            // neutral tone mapping keeps printed colours true and blacks deep; ACES greyed both
            gl.toneMapping = THREE.NeutralToneMapping;
            gl.toneMappingExposure = 1;
            useExperience.getState().setWebGL("ok");
            // A lost context (GPU reset, driver update, too many contexts on the page) is
            // not the same as "no WebGL": rebuild the scene on a fresh canvas instead of
            // dropping to the flat HTML archive.
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              onLost();
            });
          }}
        >
          <PerformanceMonitor
            onDecline={() => {
              const st = useExperience.getState();
              if (st.quality === "high") st.setDevice({ quality: "medium", reducedMotion: st.reducedMotion, isTouch: st.isTouch });
            }}
          />
          <Suspense fallback={null}>
            <SceneRoot record={record} digList={digList} />
          </Suspense>
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}

