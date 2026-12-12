import * as THREE from "three";

type Lit = THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;

interface Entry {
  m: Lit;
  color: THREE.Color;
  emissive: THREE.Color;
  env: number;
  /** physical materials: specular and clearcoat must also fall, or highlights float in the dark */
  spec?: number;
  coat?: number;
}

/**
 * Reveal-by-light for objects in the dark: scales albedo, emissive, specular
 * and environment response together, so an object emerges as if a light were
 * raised on it rather than by scaling or fading its geometry.
 * Materials are cloned once per root so shared materials stay untouched.
 */
export class LightReveal {
  private entries: Entry[] = [];
  private last = -1;
  private root: THREE.Object3D | null = null;

  attach(root: THREE.Object3D) {
    if (this.root === root) return;
    this.root = root;
    this.entries = [];
    const seen = new Map<THREE.Material, Lit>();
    root.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const swap = (mat: THREE.Material): THREE.Material => {
        if (!(mat as Lit).isMeshStandardMaterial) return mat;
        let c = seen.get(mat);
        if (!c) {
          c = (mat as Lit).clone();
          seen.set(mat, c);
          const phys = (c as THREE.MeshPhysicalMaterial).isMeshPhysicalMaterial ? (c as THREE.MeshPhysicalMaterial) : null;
          this.entries.push({
            m: c,
            color: c.color.clone(),
            emissive: c.emissive.clone(),
            env: c.envMapIntensity ?? 1,
            spec: phys?.specularIntensity,
            coat: phys?.clearcoat,
          });
        }
        return c;
      };
      mesh.material = Array.isArray(mesh.material) ? mesh.material.map(swap) : swap(mesh.material);
    });
    this.last = -1;
  }

  set(v: number) {
    const q = Math.round(Math.max(0, Math.min(1, v)) * 200) / 200;
    if (q === this.last) return;
    this.last = q;
    const k = q * q; // perceptual: light rises slowly out of black
    for (const e of this.entries) {
      e.m.color.copy(e.color).multiplyScalar(k);
      e.m.emissive.copy(e.emissive).multiplyScalar(k);
      e.m.envMapIntensity = e.env * k;
      if (e.spec !== undefined) (e.m as THREE.MeshPhysicalMaterial).specularIntensity = e.spec * k;
      // never exactly 0: crossing zero toggles a shader define and forces a recompile mid-scroll
      if (e.coat) (e.m as THREE.MeshPhysicalMaterial).clearcoat = Math.max(1e-4, e.coat * k);
    }
    if (this.root) this.root.visible = q > 0.004;
  }

  dispose() {
    this.entries.forEach((e) => e.m.dispose());
    this.entries = [];
    this.root = null;
  }
}
