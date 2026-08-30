import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { MoonPhase } from '../types';
import { MOON_PHASES, getMoonPhaseByLunarDay } from '../data/moonPhases';
import { createEarthTexture, createMoonTexture, createSunTexture } from '../utils/textureGenerator';
import { EarthMoonSkyView } from './EarthMoonSkyView';
import {
  Play,
  Pause,
  RotateCcw,
  Eye,
  Layers,
  Compass,
  Sparkles,
  Info,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Sun,
  Globe,
  Radio
} from 'lucide-react';

interface Moon3DSceneProps {
  currentDay: number;
  onDayChange: (day: number) => void;
  onPhaseSelect?: (phase: MoonPhase) => void;
}

type CameraViewMode = 'space3d' | 'topdown' | 'earth_observer';

export const Moon3DScene: React.FC<Moon3DSceneProps> = ({
  currentDay,
  onDayChange,
  onPhaseSelect
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const reqIdRef = useRef<number | null>(null);

  // Mesh refs for animation
  const earthMeshRef = useRef<THREE.Mesh | null>(null);
  const earthCloudsRef = useRef<THREE.Mesh | null>(null);
  const moonMeshRef = useRef<THREE.Mesh | null>(null);
  const moonPivotRef = useRef<THREE.Group | null>(null);
  const sightLineRef = useRef<THREE.Line | null>(null);
  const sunRaysGroupRef = useRef<THREE.Group | null>(null);
  const phaseMarkersGroupRef = useRef<THREE.Group | null>(null);

  // State controls
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playSpeed, setPlaySpeed] = useState<number>(1);
  const [cameraMode, setCameraMode] = useState<CameraViewMode>('space3d');
  const [showSunRays, setShowSunRays] = useState<boolean>(true);
  const [showSightLine, setShowSightLine] = useState<boolean>(true);
  const [showPhaseLabels, setShowPhaseLabels] = useState<boolean>(true);
  const [showEarthNightView, setShowEarthNightView] = useState<boolean>(true);
  const [isDraggingSlider, setIsDraggingSlider] = useState<boolean>(false);

  // Mouse interaction state for orbital camera
  const isInteractingRef = useRef<boolean>(false);
  const prevMousePosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const cameraSphericalRef = useRef<{ radius: number; theta: number; phi: number }>({
    radius: 34,
    theta: Math.PI / 4,
    phi: Math.PI / 3.2
  });

  const ORBIT_RADIUS = 13.5;
  const currentPhase = getMoonPhaseByLunarDay(currentDay);

  // Calculate orbital angle: Day 1 (New Moon, between Earth and Sun = 0 deg) to Day 30 (360 deg)
  // When angle = 0: Moon is at +X (between Earth at 0 and Sun at +X)
  // Counter-clockwise in XZ plane: x = ORBIT_RADIUS * cos(theta), z = -ORBIT_RADIUS * sin(theta)
  const currentAngleDeg = ((currentDay - 1) / 29.53) * 360;
  const currentAngleRad = (currentAngleDeg * Math.PI) / 180;

  // Initialize Three.js scene
  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const width = container.clientWidth || window.innerWidth || 800;
    const height = container.clientHeight || Math.max(500, window.innerHeight - 240);
    const aspect = height > 0 ? width / height : 16 / 9;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020617); // Vibrant deep space obsidian
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
    camera.position.set(22, 18, 22);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.replaceChildren(renderer.domElement);
    rendererRef.current = renderer;

    // Starfield Background
    const starsGeo = new THREE.BufferGeometry();
    const starCount = 1200;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 150 + Math.random() * 50;
      starPos[i] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPos[i + 2] = r * Math.cos(phi);
    }
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starsMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1.2,
      transparent: true,
      opacity: 0.8
    });
    const starField = new THREE.Points(starsGeo, starsMat);
    scene.add(starField);

    // Sun Light Source (+X Direction)
    // Sun is placed far to the right (+X at 45)
    const sunPos = new THREE.Vector3(45, 0, 0);
    
    // Directional Sunlight
    const sunLight = new THREE.DirectionalLight(0xffffff, 3.0);
    sunLight.position.copy(sunPos);
    sunLight.target.position.set(0, 0, 0);
    scene.add(sunLight);
    scene.add(sunLight.target);

    // Point Light from Sun for natural falloff glow
    const sunPointLight = new THREE.PointLight(0xffedd5, 2.5, 150);
    sunPointLight.position.copy(sunPos);
    scene.add(sunPointLight);

    // Subtle Ambient Light (to allow faint visibility of dark side)
    const ambientLight = new THREE.AmbientLight(0x334155, 0.45);
    scene.add(ambientLight);

    // Sun Visual Mesh
    const sunGeo = new THREE.SphereGeometry(3.5, 32, 32);
    const sunMat = new THREE.MeshBasicMaterial({
      map: createSunTexture(),
      color: 0xfff7ed
    });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    sunMesh.position.copy(sunPos);
    scene.add(sunMesh);

    // Sun Glow Halo
    const haloGeo = new THREE.SphereGeometry(4.6, 32, 32);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.35,
      side: THREE.BackSide
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.position.copy(sunPos);
    scene.add(haloMesh);

    // Sun Rays Streams (Visual golden arrows indicating sunlight straight direction)
    const sunRaysGroup = new THREE.Group();
    sunRaysGroupRef.current = sunRaysGroup;
    for (let i = -3; i <= 3; i++) {
      for (let j = -2; j <= 2; j++) {
        const rayGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(38, i * 4, j * 4),
          new THREE.Vector3(18, i * 4, j * 4)
        ]);
        const rayMat = new THREE.LineDashedMaterial({
          color: 0xfbbf24,
          dashSize: 1.5,
          gapSize: 1,
          opacity: 0.45,
          transparent: true
        });
        const rayLine = new THREE.Line(rayGeo, rayMat);
        rayLine.computeLineDistances();
        sunRaysGroup.add(rayLine);
      }
    }
    scene.add(sunRaysGroup);

    // Earth at Center (0,0,0)
    const earthGeo = new THREE.SphereGeometry(3.2, 48, 48);
    const earthMat = new THREE.MeshStandardMaterial({
      map: createEarthTexture(),
      roughness: 0.6,
      metalness: 0.1
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthMesh.rotation.z = (23.5 * Math.PI) / 180; // Axial tilt
    scene.add(earthMesh);
    earthMeshRef.current = earthMesh;

    // Earth Atmosphere Glow Rim
    const atmoGeo = new THREE.SphereGeometry(3.38, 48, 48);
    const atmoMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.15,
      side: THREE.BackSide
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    scene.add(atmoMesh);

    // Hong Kong Observer Pin (Red/Cyan marker on Earth surface)
    const pinGroup = new THREE.Group();
    const pinStickGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.8, 8);
    const pinStickMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const pinStick = new THREE.Mesh(pinStickGeo, pinStickMat);
    pinStick.position.y = 0.4;
    pinGroup.add(pinStick);

    const pinHeadGeo = new THREE.SphereGeometry(0.2, 16, 16);
    const pinHeadMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });
    const pinHead = new THREE.Mesh(pinHeadGeo, pinHeadMat);
    pinHead.position.y = 0.8;
    pinGroup.add(pinHead);

    pinGroup.position.set(1.5, 2.5, 0.8).normalize().multiplyScalar(3.2);
    pinGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pinGroup.position.clone().normalize());
    earthMesh.add(pinGroup);

    // Moon Orbit Ring (Dotted golden circular path)
    const orbitCurve = new THREE.EllipseCurve(0, 0, ORBIT_RADIUS, ORBIT_RADIUS, 0, 2 * Math.PI, false, 0);
    const orbitPoints = orbitCurve.getPoints(120);
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(
      orbitPoints.map((p) => new THREE.Vector3(p.x, 0, -p.y))
    );
    const orbitMat = new THREE.LineDashedMaterial({
      color: 0xf59e0b,
      dashSize: 0.6,
      gapSize: 0.4,
      opacity: 0.6,
      transparent: true
    });
    const orbitLine = new THREE.Line(orbitGeo, orbitMat);
    orbitLine.computeLineDistances();
    scene.add(orbitLine);

    // Moon Mesh Group
    const moonPivot = new THREE.Group();
    scene.add(moonPivot);
    moonPivotRef.current = moonPivot;

    const moonGeo = new THREE.SphereGeometry(1.25, 36, 36);
    const moonMat = new THREE.MeshStandardMaterial({
      map: createMoonTexture(),
      roughness: 0.85,
      metalness: 0.05
    });
    const moonMesh = new THREE.Mesh(moonGeo, moonMat);
    moonPivot.add(moonMesh);
    moonMeshRef.current = moonMesh;

    // Sightline from Earth (0,0,0) to Moon
    const sightGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(ORBIT_RADIUS, 0, 0)
    ]);
    const sightMat = new THREE.LineDashedMaterial({
      color: 0x38bdf8,
      dashSize: 0.5,
      gapSize: 0.3,
      opacity: 0.8,
      transparent: true
    });
    const sightLine = new THREE.Line(sightGeo, sightMat);
    sightLine.computeLineDistances();
    scene.add(sightLine);
    sightLineRef.current = sightLine;

    // 8 Key Moon Phase Markers on the orbit
    const phaseMarkersGroup = new THREE.Group();
    phaseMarkersGroupRef.current = phaseMarkersGroup;

    MOON_PHASES.forEach((phase) => {
      const angleRad = (phase.orbitalAngle * Math.PI) / 180;
      // Position on XZ plane (Counter-clockwise: 0=NewMoon at +X, 90=FirstQuarter at -Z, 180=FullMoon at -X, 270=ThirdQuarter at +Z)
      const px = ORBIT_RADIUS * Math.cos(angleRad);
      const pz = -ORBIT_RADIUS * Math.sin(angleRad);

      // Node ring marker
      const nodeGeo = new THREE.RingGeometry(0.35, 0.5, 24);
      const nodeMat = new THREE.MeshBasicMaterial({
        color: 0xfde047,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.7
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.set(px, 0.05, pz);
      nodeMesh.rotation.x = Math.PI / 2;
      phaseMarkersGroup.add(nodeMesh);

      // Small sphere node
      const dotGeo = new THREE.SphereGeometry(0.18, 12, 12);
      const dotMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const dotMesh = new THREE.Mesh(dotGeo, dotMat);
      dotMesh.position.set(px, 0.1, pz);
      phaseMarkersGroup.add(dotMesh);
    });
    scene.add(phaseMarkersGroup);

    // Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries.length) return;
      const { width: newW, height: newH } = entries[0].contentRect;
      if (newW > 0 && newH > 0 && cameraRef.current && rendererRef.current) {
        cameraRef.current.aspect = newW / newH;
        cameraRef.current.updateProjectionMatrix();
        rendererRef.current.setSize(newW, newH);
      }
    });
    resizeObserver.observe(container);

    // Render loop
    const animate = () => {
      reqIdRef.current = requestAnimationFrame(animate);

      // Earth slow rotation
      if (earthMeshRef.current) {
        earthMeshRef.current.rotation.y += 0.002;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      if (reqIdRef.current) cancelAnimationFrame(reqIdRef.current);
      resizeObserver.disconnect();
      renderer.dispose();
    };
  }, []);

  // Update Moon and Sightline position when currentDay changes
  useEffect(() => {
    if (!moonMeshRef.current || !sightLineRef.current) return;

    // Counter-clockwise in XZ plane
    // Angle 0: +X (New Moon)
    // Angle 90 (First Quarter): -Z
    // Angle 180 (Full Moon): -X
    // Angle 270 (Third Quarter): +Z
    const px = ORBIT_RADIUS * Math.cos(currentAngleRad);
    const pz = -ORBIT_RADIUS * Math.sin(currentAngleRad);

    moonMeshRef.current.position.set(px, 0, pz);

    // Update sightline points
    const points = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(px, 0, pz)];
    sightLineRef.current.geometry.setFromPoints(points);
    sightLineRef.current.computeLineDistances();
  }, [currentAngleRad]);

  // Update visibility toggles
  useEffect(() => {
    if (sunRaysGroupRef.current) sunRaysGroupRef.current.visible = showSunRays;
    if (sightLineRef.current) sightLineRef.current.visible = showSightLine;
    if (phaseMarkersGroupRef.current) phaseMarkersGroupRef.current.visible = showPhaseLabels;
  }, [showSunRays, showSightLine, showPhaseLabels]);

  // Handle Camera Position based on mode
  useEffect(() => {
    if (!cameraRef.current) return;
    const camera = cameraRef.current;

    if (cameraMode === 'topdown') {
      // Direct Top-down North Pole View
      camera.position.set(0, 42, 0.001);
      camera.lookAt(0, 0, 0);
    } else if (cameraMode === 'space3d') {
      // Perspective 3D Orbit View
      const { radius, theta, phi } = cameraSphericalRef.current;
      const cx = radius * Math.sin(phi) * Math.sin(theta);
      const cy = radius * Math.cos(phi);
      const cz = radius * Math.sin(phi) * Math.cos(theta);
      camera.position.set(cx, cy, cz);
      camera.lookAt(0, 0, 0);
    } else if (cameraMode === 'earth_observer') {
      // Closer Earth Observer view
      const px = ORBIT_RADIUS * Math.cos(currentAngleRad);
      const pz = -ORBIT_RADIUS * Math.sin(currentAngleRad);
      camera.position.set(px * 0.28, 4, pz * 0.28);
      camera.lookAt(px, 0, pz);
    }
  }, [cameraMode, currentAngleRad]);

  // Continuous animation loop for play/pause
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      onDayChange((prev) => {
        let next = prev + 0.08 * playSpeed;
        if (next > 30) next = 1;
        return next;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isPlaying, playSpeed, onDayChange]);

  // Mouse & Touch Orbit Controls for 3D View
  const handleMouseDown = (e: React.MouseEvent) => {
    if (cameraMode !== 'space3d') return;
    isInteractingRef.current = true;
    prevMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isInteractingRef.current || cameraMode !== 'space3d' || !cameraRef.current) return;
    const dx = e.clientX - prevMousePosRef.current.x;
    const dy = e.clientY - prevMousePosRef.current.y;
    prevMousePosRef.current = { x: e.clientX, y: e.clientY };

    const spherical = cameraSphericalRef.current;
    spherical.theta -= dx * 0.008;
    spherical.phi = Math.max(0.1, Math.min(Math.PI / 2 - 0.05, spherical.phi - dy * 0.008));

    const cx = spherical.radius * Math.sin(spherical.phi) * Math.sin(spherical.theta);
    const cy = spherical.radius * Math.cos(spherical.phi);
    const cz = spherical.radius * Math.sin(spherical.phi) * Math.cos(spherical.theta);
    cameraRef.current.position.set(cx, cy, cz);
    cameraRef.current.lookAt(0, 0, 0);
  };

  const handleMouseUp = () => {
    isInteractingRef.current = false;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (cameraMode !== 'space3d' || e.touches.length === 0) return;
    isInteractingRef.current = true;
    prevMousePosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isInteractingRef.current || cameraMode !== 'space3d' || !cameraRef.current || e.touches.length === 0) return;
    const dx = e.touches[0].clientX - prevMousePosRef.current.x;
    const dy = e.touches[0].clientY - prevMousePosRef.current.y;
    prevMousePosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };

    const spherical = cameraSphericalRef.current;
    spherical.theta -= dx * 0.01;
    spherical.phi = Math.max(0.1, Math.min(Math.PI / 2 - 0.05, spherical.phi - dy * 0.01));

    const cx = spherical.radius * Math.sin(spherical.phi) * Math.sin(spherical.theta);
    const cy = spherical.radius * Math.cos(spherical.phi);
    const cz = spherical.radius * Math.sin(spherical.phi) * Math.cos(spherical.theta);
    cameraRef.current.position.set(cx, cy, cz);
    cameraRef.current.lookAt(0, 0, 0);
  };

  const handleTouchEnd = () => {
    isInteractingRef.current = false;
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (cameraMode !== 'space3d' || !cameraRef.current) return;
    const spherical = cameraSphericalRef.current;
    spherical.radius = Math.max(16, Math.min(65, spherical.radius + e.deltaY * 0.03));
    const cx = spherical.radius * Math.sin(spherical.phi) * Math.sin(spherical.theta);
    const cy = spherical.radius * Math.cos(spherical.phi);
    const cz = spherical.radius * Math.sin(spherical.phi) * Math.cos(spherical.theta);
    cameraRef.current.position.set(cx, cy, cz);
    cameraRef.current.lookAt(0, 0, 0);
  };

  // Jump to specific moon phase
  const handleJumpToPhase = (phase: MoonPhase) => {
    const day = (phase.lunarDayRange[0] + phase.lunarDayRange[1]) / 2;
    onDayChange(day);
    if (onPhaseSelect) onPhaseSelect(phase);
  };

  return (
    <div id="moon-3d-scene-container" className="flex flex-col w-full flex-1 min-h-[calc(100vh-140px)] relative select-none">
      {/* 3D WebGL Canvas Layer */}
      <div
        ref={containerRef}
        className="w-full flex-1 min-h-[460px] sm:min-h-[520px] relative cursor-grab active:cursor-grabbing bg-slate-950 overflow-hidden touch-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheel}
      />

      {/* Top Floating Header & View Controls */}
      <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 pointer-events-none z-10">
        {/* Left: Current Phase Indicator Badge */}
        <div className="pointer-events-auto bg-slate-900/60 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-slate-800 shadow-lg flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-yellow-400 text-slate-950 font-extrabold flex items-center justify-center text-base shadow-[0_0_15px_rgba(250,204,21,0.5)] shrink-0">
            {currentPhase.id}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white text-base">{currentPhase.name}</span>
              <span className="text-[11px] text-yellow-300 font-bold px-2.5 py-0.5 rounded-full bg-yellow-500/20 border border-yellow-500/40">
                {currentPhase.lunarDayText}
              </span>
            </div>
            <p className="text-xs text-slate-400 font-normal mt-0.5">{currentPhase.shapeDescription}</p>
          </div>
        </div>

        {/* Center/Right: Camera View Switcher Buttons */}
        <div className="pointer-events-auto flex items-center gap-1.5 bg-slate-900/60 backdrop-blur-md p-1.5 rounded-full border border-slate-800 shadow-lg">
          <button
            id="btn-view-space"
            onClick={() => setCameraMode('space3d')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
              cameraMode === 'space3d'
                ? 'bg-yellow-400 text-slate-950 font-bold shadow-[0_0_15px_rgba(250,204,21,0.4)]'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>3D 太空自由視角</span>
          </button>
          <button
            id="btn-view-topdown"
            onClick={() => setCameraMode('topdown')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
              cameraMode === 'topdown'
                ? 'bg-yellow-400 text-slate-950 font-bold shadow-[0_0_15px_rgba(250,204,21,0.4)]'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>北極俯瞰 (平面幾何)</span>
          </button>
          <button
            id="btn-toggle-skyview"
            onClick={() => setShowEarthNightView((prev) => !prev)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
              showEarthNightView
                ? 'bg-blue-600 hover:bg-blue-500 text-white font-bold border border-blue-400 shadow-lg shadow-blue-900/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{showEarthNightView ? '隱藏地球實況' : '開啟地球實況'}</span>
          </button>
        </div>
      </div>

      {/* Floating 3D Sunlight & Direction Annotations */}
      <div className="absolute top-20 right-4 pointer-events-none z-10 flex flex-col items-end gap-2 text-xs">
        <div className="bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-yellow-500/40 text-yellow-300 flex items-center gap-2 shadow-lg">
          <Sun className="w-4 h-4 text-yellow-400 animate-spin" style={{ animationDuration: '12s' }} />
          <span className="font-semibold">太陽光由右方 (+X) 平行直射 ☀️</span>
        </div>
        <div className="bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-blue-500/40 text-blue-300 flex items-center gap-1.5 shadow-lg">
          <Globe className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-semibold">月球逆時針公轉（自西向東）🔄</span>
        </div>
      </div>

      {/* Floating Earth Observer Night Sky Overlay View (Collapsible) */}
      {showEarthNightView && (
        <div className="absolute bottom-28 right-4 w-72 sm:w-80 pointer-events-auto z-20 transition-all duration-300">
          <EarthMoonSkyView
            currentDay={currentDay}
            currentPhase={currentPhase}
            orbitalAngle={currentAngleDeg}
          />
        </div>
      )}

      {/* 8 Phase Quick Selection Chips Bar */}
      <div className="absolute top-20 left-4 pointer-events-auto z-10 max-w-[210px] hidden md:flex flex-col gap-1.5 bg-slate-900/60 backdrop-blur-md p-3 rounded-3xl border border-slate-700 shadow-xl">
        <div className="text-[11px] font-bold text-yellow-400 uppercase tracking-wider px-1 py-0.5 flex items-center justify-between border-b border-slate-800 mb-0.5">
          <span>八大月相快速跳轉</span>
          <Sparkles className="w-3 h-3 text-yellow-400" />
        </div>
        <div className="flex flex-col gap-1 max-h-[260px] overflow-y-auto pr-1">
          {MOON_PHASES.map((p) => {
            const isActive = currentPhase.id === p.id;
            return (
              <button
                key={p.id}
                id={`btn-quick-phase-${p.id}`}
                onClick={() => handleJumpToPhase(p)}
                className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs flex items-center justify-between transition-all ${
                  isActive
                    ? 'bg-yellow-400 text-slate-950 font-extrabold shadow-[0_0_12px_rgba(250,204,21,0.4)]'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className="w-4 text-[10px] opacity-70">#{p.id}</span>
                  <span>{p.name}</span>
                </div>
                <span className={`text-[10px] ${isActive ? 'text-slate-950 font-bold' : 'text-slate-400'}`}>
                  {p.lunarDayRange[0] === p.lunarDayRange[1] ? `初${p.lunarDayRange[0]}` : `初${p.lunarDayRange[0]}-初${p.lunarDayRange[1]}`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Master Interactive Controls Bar */}
      <div
        id="moon-controls-panel"
        className="bg-slate-900/80 backdrop-blur-md border-t border-slate-700 px-4 py-3.5 z-20 flex flex-col gap-3 shadow-2xl"
      >
        {/* Main Lunar Day Scrubbing Slider & Play Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Play / Pause / Step Controls */}
          <div className="flex items-center gap-2">
            <button
              id="btn-play-pause"
              onClick={() => setIsPlaying(!isPlaying)}
              className={`p-2.5 rounded-full font-bold flex items-center justify-center transition-all ${
                isPlaying
                  ? 'bg-yellow-400 text-slate-950 shadow-[0_0_15px_rgba(250,204,21,0.5)]'
                  : 'bg-blue-600 hover:bg-blue-500 border border-blue-400 text-white shadow-lg shadow-blue-900/20'
              }`}
              title={isPlaying ? '暫停公轉動畫' : '播放公轉動畫'}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
            </button>

            <button
              id="btn-prev-day"
              onClick={() => onDayChange(Math.max(1, currentDay - 1))}
              className="p-2 rounded-full bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700 transition"
              title="前一天"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center bg-slate-950 px-3.5 py-1.5 rounded-full border border-slate-800 gap-2">
              <span className="text-xs text-slate-400">農曆：</span>
              <span className="font-extrabold text-yellow-400 text-sm">
                第 {Math.round(currentDay)} 天 ({currentPhase.lunarDayText})
              </span>
            </div>

            <button
              id="btn-next-day"
              onClick={() => onDayChange(Math.min(30, currentDay + 1))}
              className="p-2 rounded-full bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700 transition"
              title="後一天"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              id="btn-reset-day"
              onClick={() => onDayChange(1)}
              className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 border border-slate-700 transition"
              title="重置到初一（新月）"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Speed Selector */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-full border border-slate-800">
            <span className="text-[11px] text-slate-400 px-2.5">速度：</span>
            {[0.5, 1, 2, 4].map((spd) => (
              <button
                key={spd}
                onClick={() => setPlaySpeed(spd)}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold transition ${
                  playSpeed === spd
                    ? 'bg-yellow-400 text-slate-950 font-extrabold shadow-[0_0_10px_rgba(250,204,21,0.4)]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>

          {/* Toggles */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSunRays((prev) => !prev)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                showSunRays
                  ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40'
                  : 'bg-slate-800/60 text-slate-400 border-slate-700'
              }`}
            >
              太陽光束: {showSunRays ? '開' : '關'}
            </button>
            <button
              onClick={() => setShowSightLine((prev) => !prev)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                showSightLine
                  ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                  : 'bg-slate-800/60 text-slate-400 border-slate-700'
              }`}
            >
              地月視線: {showSightLine ? '開' : '關'}
            </button>
            <button
              onClick={() => setShowPhaseLabels((prev) => !prev)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                showPhaseLabels
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-slate-800/60 text-slate-400 border-slate-700'
              }`}
            >
              軌道節點: {showPhaseLabels ? '開' : '關'}
            </button>
          </div>
        </div>

        {/* Timeline Slider with Phase Labels */}
        <div className="w-full flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 font-medium">
            <span>初一 (新月)</span>
            <span>初七/八 (上弦月)</span>
            <span>十五/十六 (滿月)</span>
            <span>廿二/廿三 (下弦月)</span>
            <span>三十 (殘月/新月)</span>
          </div>
          <div className="relative flex items-center">
            <input
              id="lunar-day-slider"
              type="range"
              min={1}
              max={30}
              step={0.1}
              value={currentDay}
              onChange={(e) => onDayChange(parseFloat(e.target.value))}
              onMouseDown={() => setIsDraggingSlider(true)}
              onMouseUp={() => setIsDraggingSlider(false)}
              className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-yellow-400 focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
