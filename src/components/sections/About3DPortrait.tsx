import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

/**
 * Abstract portrait-inspired 3D geometric glass & metallic sculpture.
 * Recolored in the iQOO #F0B31C yellow, #C8920A amber & obsidian aesthetic.
 */
export function About3DPortrait() {
  const mountRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    const el = mountRef.current;
    if (!el || prefersReducedMotion) {
      setWebglOk(false);
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      setWebglOk(false);
      return;
    }

    setWebglOk(true);
    const width = el.clientWidth || 360;
    const height = el.clientHeight || 360;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const ambient = new THREE.AmbientLight(
      theme === 'dark' ? 0xfafaf7 : 0xffffff,
      theme === 'dark' ? 0.85 : 1.25
    );
    scene.add(ambient);

    const goldLight = new THREE.PointLight(0xf0b31c, 4.5, 16);
    goldLight.position.set(2.5, 2.5, 3.5);
    scene.add(goldLight);

    const amberLight = new THREE.PointLight(0xc8920a, 4.0, 16);
    amberLight.position.set(-2.5, -2, 3);
    scene.add(amberLight);

    const group = new THREE.Group();
    scene.add(group);

    // Core crystalline icosahedron in iQOO Yellow
    const coreGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F0B31C'),
      metalness: 0.35,
      roughness: 0.16,
      clearcoat: 1,
      transparent: true,
      opacity: 0.9,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    // Wireframe obsidian / ivory lattice cage
    const cageGeo = new THREE.IcosahedronGeometry(1.36, 0);
    const cageMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(theme === 'dark' ? '#FAFAF7' : '#1A1A1A'),
      wireframe: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.38 : 0.32,
    });
    const cage = new THREE.Mesh(cageGeo, cageMat);
    group.add(cage);

    // Tilted Amber Gyro Ring
    const ringGeo = new THREE.TorusGeometry(1.82, 0.045, 20, 90);
    const ringMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(theme === 'dark' ? '#F0B31C' : '#1A1A1A'),
      metalness: 0.65,
      roughness: 0.22,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.set(1.05, 0.45, 0);
    group.add(ring);

    const target = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      target.y = Math.max(-0.5, Math.min(0.5, nx * 0.45));
      target.x = Math.max(-0.5, Math.min(0.5, ny * 0.35));
    };
    el.addEventListener('pointermove', onMove, { passive: true });

    const onResize = () => {
      if (!el || !renderer) return;
      const w = el.clientWidth || 360;
      const h = el.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const startTime = performance.now();
    let raf = 0;

    const tick = () => {
      raf = window.requestAnimationFrame(tick);
      const t = (performance.now() - startTime) * 0.001;

      group.rotation.y += (target.y - group.rotation.y) * 0.05;
      group.rotation.x += (target.x - group.rotation.x) * 0.05;

      core.rotation.y = t * 0.28;
      core.rotation.x = Math.sin(t * 0.4) * 0.2;
      cage.rotation.y = -t * 0.18;
      cage.rotation.z = t * 0.12;
      ring.rotation.z = t * 0.32;

      renderer?.render(scene, camera);
    };
    tick();

    return () => {
      window.cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement && el.contains(renderer.domElement)) {
        el.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion, theme]);

  return (
    <div className="relative flex h-[320px] w-full items-center justify-center overflow-hidden rounded-3xl border border-black bg-black dark:border-[#F0B31C]/35 dark:bg-[#141410] sm:h-[380px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-56 w-56 rounded-full bg-[#F0B31C]/18 blur-3xl"
      />

      {!webglOk && (
        <svg viewBox="0 0 260 260" className="h-56 w-56" fill="none">
          <polygon
            points="130,28 216,78 216,182 130,232 44,182 44,78"
            stroke="#F0B31C"
            strokeWidth="2.5"
            fill="#F0B31C"
            fillOpacity="0.16"
          />
          <ellipse
            cx="130"
            cy="130"
            rx="105"
            ry="38"
            transform="rotate(-22 130 130)"
            stroke="#FAFAF7"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
          <circle cx="130" cy="130" r="36" fill="#F0B31C" fillOpacity="0.32" />
        </svg>
      )}

      <div ref={mountRef} className="relative z-10 h-full w-full" />

      <div className="pointer-events-none absolute right-5 bottom-4 left-5 z-20 flex items-center justify-between font-label text-[10px] font-bold tracking-[0.2em] text-white/60 uppercase">
        <span>3D IDENTITY SCULPTURE</span>
        <span className="text-[#F0B31C]">INTERACTIVE TILT</span>
      </div>
    </div>
  );
}
