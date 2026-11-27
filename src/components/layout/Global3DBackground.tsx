import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

interface Global3DBackgroundProps {
  activeSection: string;
}

const sectionOffsets: Record<string, { x: number; y: number; rot: number }> = {
  '#home': { x: 2.35, y: 0.15, rot: 0 },
  '#about': { x: -2.4, y: -0.2, rot: 0.5 },
  '#skills': { x: 2.5, y: 0.3, rot: 1.0 },
  '#projects': { x: -2.3, y: 0.25, rot: 1.6 },
  '#experience': { x: 2.4, y: -0.25, rot: 2.2 },
  '#education': { x: -2.45, y: 0.15, rot: 2.8 },
  '#achievements': { x: 2.35, y: 0.2, rot: 3.4 },
  '#certifications': { x: -2.3, y: -0.2, rot: 4.0 },
  '#coding-profiles': { x: 2.45, y: 0.1, rot: 4.6 },
  '#contact': { x: -2.15, y: 0.15, rot: 5.2 },
};

/**
 * Shared persistent WebGL 3D background across all 10 portfolio sections.
 * Styled to complement the iQOO #F0B31C yellow / #C8920A amber / obsidian palette
 * while remaining subtle behind crisp readable content (z-0, pointer-events-none).
 */
export function Global3DBackground({ activeSection }: Global3DBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<string>(activeSection);
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const [webglActive, setWebglActive] = useState(true);

  useEffect(() => {
    sectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion) {
      setWebglActive(false);
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglActive(false);
      return;
    }

    setWebglActive(true);
    const width = window.innerWidth;
    const height = window.innerHeight;
    const isMobile = width < 768;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = theme === 'dark' ? 1.12 : 1.02;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 10.5);

    // Warm studio lighting matching iQOO yellow (#F0B31C), deep amber (#C8920A) & obsidian
    const ambient = new THREE.AmbientLight(
      theme === 'dark' ? 0xfafaf7 : 0xffffff,
      theme === 'dark' ? 0.6 : 1.2
    );
    scene.add(ambient);

    const yellowKeyLight = new THREE.DirectionalLight(0xf0b31c, 2.35);
    yellowKeyLight.position.set(6, 5, 6);
    scene.add(yellowKeyLight);

    const amberRimLight = new THREE.DirectionalLight(0xc8920a, 1.95);
    amberRimLight.position.set(-6, -4, 4);
    scene.add(amberRimLight);

    const warmFillLight = new THREE.PointLight(0xfef6dd, 1.5, 26);
    warmFillLight.position.set(0, 4, 5);
    scene.add(warmFillLight);

    // iQOO Yellow & Obsidian Materials
    const iqooYellowMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F0B31C'),
      metalness: 0.42,
      roughness: 0.2,
      clearcoat: 0.85,
      transparent: true,
      opacity: theme === 'dark' ? 0.82 : 0.36,
    });

    const amberMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#C8920A'),
      metalness: 0.38,
      roughness: 0.24,
      clearcoat: 0.8,
      transparent: true,
      opacity: theme === 'dark' ? 0.72 : 0.3,
    });

    const brushedNeutralMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(theme === 'dark' ? '#E8E5DB' : '#1A1A1A'),
      metalness: 0.82,
      roughness: 0.26,
      transparent: true,
      opacity: theme === 'dark' ? 0.55 : 0.24,
    });

    const creamGlassRingMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(theme === 'dark' ? '#F0B31C' : '#C8920A'),
      metalness: 0.2,
      roughness: 0.16,
      clearcoat: 0.95,
      transparent: true,
      opacity: theme === 'dark' ? 0.44 : 0.25,
    });

    const primaryCluster = new THREE.Group();
    scene.add(primaryCluster);

    const secondaryCluster = new THREE.Group();
    scene.add(secondaryCluster);

    const geometries: THREE.BufferGeometry[] = [];
    interface FloatObj {
      mesh: THREE.Object3D;
      base: THREE.Vector3;
      speed: number;
      amp: number;
      rot: THREE.Vector3;
      phase: number;
    }
    const floaters: FloatObj[] = [];

    const addFloater = (
      parent: THREE.Group,
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      pos: [number, number, number],
      rotInit: [number, number, number],
      speed: number,
      amp: number,
      rotSpeed: [number, number, number],
      phase: number
    ) => {
      geometries.push(geo);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...pos);
      mesh.rotation.set(...rotInit);
      parent.add(mesh);
      floaters.push({
        mesh,
        base: mesh.position.clone(),
        speed,
        amp,
        rot: new THREE.Vector3(...rotSpeed),
        phase,
      });
    };

    // Primary Cluster objects
    addFloater(
      primaryCluster,
      new THREE.SphereGeometry(0.92, isMobile ? 24 : 40, isMobile ? 24 : 40),
      iqooYellowMat,
      [0, 0.1, 0],
      [0, 0, 0],
      0.85,
      0.16,
      [0.05, 0.1, 0],
      0
    );
    addFloater(
      primaryCluster,
      new THREE.TorusGeometry(1.62, 0.05, 18, isMobile ? 48 : 84),
      brushedNeutralMat,
      [0, 0.1, 0],
      [1.1, 0.35, 0.2],
      0.7,
      0.1,
      [0.08, 0.14, 0.04],
      1.1
    );
    addFloater(
      primaryCluster,
      new THREE.TorusGeometry(2.15, 0.032, 16, isMobile ? 48 : 84),
      creamGlassRingMat,
      [0.1, 0, -0.4],
      [-0.85, 0.5, 0.3],
      0.6,
      0.12,
      [-0.08, 0.11, -0.04],
      2.2
    );
    addFloater(
      primaryCluster,
      new THREE.BoxGeometry(0.64, 0.64, 0.64),
      amberMat,
      [-1.45, 1.35, -0.8],
      [0.5, 0.6, 0.2],
      0.95,
      0.2,
      [0.18, 0.22, 0.1],
      0.7
    );

    if (!isMobile) {
      addFloater(
        primaryCluster,
        new THREE.OctahedronGeometry(0.52, 0),
        brushedNeutralMat,
        [1.55, -1.25, 0.4],
        [0.2, 0.4, 0],
        1.05,
        0.18,
        [0.14, -0.2, 0.12],
        2.7
      );

      // Secondary counter-cluster shapes
      addFloater(
        secondaryCluster,
        new THREE.SphereGeometry(0.42, 28, 28),
        amberMat,
        [0, 0.6, -1.4],
        [0, 0, 0],
        0.9,
        0.22,
        [0.08, 0.08, 0],
        1.5
      );
      addFloater(
        secondaryCluster,
        new THREE.TorusGeometry(1.05, 0.03, 14, 64),
        brushedNeutralMat,
        [0.2, -0.8, -1.8],
        [0.8, -0.4, 0.2],
        0.75,
        0.16,
        [0.1, 0.12, -0.06],
        3.1
      );
      addFloater(
        secondaryCluster,
        new THREE.BoxGeometry(0.38, 0.38, 0.38),
        iqooYellowMat,
        [-0.7, -1.5, -1.0],
        [0.3, 0.5, 0.1],
        1.1,
        0.2,
        [-0.16, 0.18, 0.08],
        4.0
      );
    }

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = ((e.clientX / window.innerWidth) * 2 - 1) * 0.22;
      pointer.y = ((e.clientY / window.innerHeight) * 2 - 1) * 0.14;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!renderer) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const startTime = performance.now();
    let raf = 0;
    const currentPos = { x: 2.35, y: 0.15, rot: 0 };

    const animate = () => {
      raf = window.requestAnimationFrame(animate);
      const t = (performance.now() - startTime) * 0.001;
      const scrollRatio =
        document.documentElement.scrollHeight > window.innerHeight
          ? window.scrollY /
            (document.documentElement.scrollHeight - window.innerHeight)
          : 0;

      const targetCfg =
        sectionOffsets[sectionRef.current] ?? sectionOffsets['#home'];
      const scaleFactor = window.innerWidth < 768 ? 0.55 : 0.9;

      currentPos.x += (targetCfg.x * (window.innerWidth < 768 ? 0.45 : 1) - currentPos.x) * 0.035;
      currentPos.y += (targetCfg.y - currentPos.y) * 0.035;
      currentPos.rot += (targetCfg.rot - currentPos.rot) * 0.035;

      primaryCluster.position.set(
        currentPos.x + pointer.x * 0.8,
        currentPos.y - pointer.y * 0.6 + Math.sin(scrollRatio * Math.PI * 3) * 0.25,
        0
      );
      primaryCluster.rotation.y = currentPos.rot * 0.45 + pointer.x * 0.6;
      primaryCluster.rotation.x = pointer.y * 0.45;
      primaryCluster.scale.setScalar(scaleFactor);

      secondaryCluster.position.set(
        -currentPos.x * 1.15 - pointer.x * 0.5,
        -currentPos.y + Math.cos(scrollRatio * Math.PI * 2) * 0.4,
        -0.8
      );
      secondaryCluster.rotation.y = -currentPos.rot * 0.35;

      for (const item of floaters) {
        item.mesh.position.y =
          item.base.y + Math.sin(t * item.speed + item.phase) * item.amp;
        item.mesh.rotation.x += item.rot.x * 0.01;
        item.mesh.rotation.y += item.rot.y * 0.01;
        item.mesh.rotation.z += item.rot.z * 0.01;
      }

      renderer?.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geometries.forEach((g) => g.dispose());
      [iqooYellowMat, amberMat, brushedNeutralMat, creamGlassRingMat].forEach((m) =>
        m.dispose()
      );
      renderer?.dispose();
      if (renderer?.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion, theme]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle Warm Yellow Atmospheric Glows */}
      <div className="absolute -top-36 right-[-10%] h-[500px] w-[500px] rounded-full bg-[#F0B31C]/10 blur-3xl dark:bg-[#F0B31C]/12" />
      <div className="absolute top-1/2 left-[-10%] h-[420px] w-[420px] rounded-full bg-[#C8920A]/8 blur-3xl dark:bg-[#C8920A]/10" />
      <div className="absolute right-[8%] bottom-[-12%] h-[400px] w-[400px] rounded-full bg-[#F0B31C]/8 blur-3xl dark:bg-[#F0B31C]/10" />

      {/* Reduced-Motion / Non-WebGL Atmospheric Fallback */}
      {!webglActive && (
        <div className="absolute inset-0 opacity-65">
          <div className="absolute top-28 right-10 h-56 w-56 rounded-full border border-[#F0B31C]/40 bg-gradient-to-br from-[#F0B31C]/18 to-[#FEF6DD]/25 blur-sm" />
          <div className="absolute bottom-24 left-10 h-44 w-44 rotate-12 rounded-3xl border border-[#C8920A]/35 bg-[#F0B31C]/10" />
        </div>
      )}

      {/* Single Shared WebGL Scene Canvas */}
      <div ref={containerRef} className="h-full w-full opacity-90" />
    </div>
  );
}
