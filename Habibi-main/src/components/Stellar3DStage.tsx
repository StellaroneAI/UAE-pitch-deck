import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { ChapterMeta } from '../data/pitchData';

interface Stellar3DStageProps {
  activeChapter: ChapterMeta;
  exploded: boolean;
  autoOrbit: boolean;
  cameraResetSignal: number;
  scrollProgress: number; // 0..1 normalized user scroll position
  fundHeights: number[]; // Normalized heights for 3D capital/market pillars
  onNodeSelect?: (layerLabel: string) => void;
}

// Reusable math objects at module scope (Zero-GC render loop)
const _targetCamPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _dummy = new THREE.Object3D();
const _packetPos = new THREE.Vector3();
const _rayMouse = new THREE.Vector2();

function createPedestalGridTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const cx = size / 2;
    const cy = size / 2;

    // Subtle concentric calibration rings
    const radii = [110, 195, 280, 365, 450, 490];
    radii.forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = idx % 2 === 0 ? 'rgba(16, 185, 129, 0.34)' : 'rgba(6, 182, 212, 0.22)';
      ctx.lineWidth = idx === radii.length - 1 ? 3 : 1.5;
      ctx.stroke();
    });

    // Radial degree ticks
    for (let i = 0; i < 72; i++) {
      const angle = (i / 72) * Math.PI * 2;
      const inner = i % 6 === 0 ? 425 : 438;
      const outer = 450;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
      ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
      ctx.strokeStyle = i % 6 === 0 ? 'rgba(16, 185, 129, 0.6)' : 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = i % 6 === 0 ? 2 : 1;
      ctx.stroke();
    }

    // Orthogonal axis hairlines
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 485, cy);
    ctx.lineTo(cx + 485, cy);
    ctx.moveTo(cx, cy - 485);
    ctx.lineTo(cx, cy + 485);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 16, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.28)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function Stellar3DStage({
  activeChapter,
  exploded,
  autoOrbit,
  cameraResetSignal,
  scrollProgress,
  fundHeights,
  onNodeSelect,
}: Stellar3DStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Mutable refs so React UI updates never re-create the WebGLRenderer
  const chapterRef = useRef<ChapterMeta>(activeChapter);
  const explodedRef = useRef<boolean>(exploded);
  const autoOrbitRef = useRef<boolean>(autoOrbit);
  const scrollProgressRef = useRef<number>(scrollProgress);
  const fundHeightsRef = useRef<number[]>(fundHeights);
  const cameraAnimatingRef = useRef<boolean>(true);
  const onNodeSelectRef = useRef(onNodeSelect);

  useEffect(() => {
    chapterRef.current = activeChapter;
    cameraAnimatingRef.current = true;
  }, [activeChapter, cameraResetSignal]);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    autoOrbitRef.current = autoOrbit;
  }, [autoOrbit]);

  useEffect(() => {
    scrollProgressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    fundHeightsRef.current = fundHeights;
  }, [fundHeights]);

  useEffect(() => {
    onNodeSelectRef.current = onNodeSelect;
  }, [onNodeSelect]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Software-WebGL probe via renderer string (never UA)
    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    // 2. Scene, Camera & Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x06090f);
    scene.fog = new THREE.FogExp2(0x06090f, 0.036);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 120);
    camera.position.set(...chapterRef.current.cameraPreset.pos);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 3. Studio Environment Reflection (RoomEnvironment on every device)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 4. Three-Point Studio Lighting + Area Softbox
    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x09111e, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.9);
    keyLight.position.set(6, 10, 7);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 30;
    const d = 8;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x10b981, 1.45);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0x06b6d4, 2.2, 6, 3);
      softbox.position.set(0, 6.5, 4);
      softbox.lookAt(0, 0.5, 0);
      scene.add(softbox);
    }

    // 5. Shared PBR Materials
    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      metalness: 0.9,
      roughness: 0.22,
      anisotropy: 0.7,
      clearcoat: 0.4,
    });
    const brushedSilverMat = new THREE.MeshPhysicalMaterial({
      color: 0x94a3b8,
      metalness: 0.95,
      roughness: 0.18,
      anisotropy: 0.8,
    });
    const darkSlateMat = new THREE.MeshStandardMaterial({
      color: 0x0d1520,
      metalness: 0.35,
      roughness: 0.72,
    });
    const emeraldGlowMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 1.2,
      metalness: 0.2,
      roughness: 0.3,
    });
    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x0891b2,
      emissiveIntensity: 1.15,
      metalness: 0.25,
      roughness: 0.28,
    });
    const amberGlowMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.95,
      metalness: 0.3,
      roughness: 0.35,
    });
    const crystalCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0x99f6e4,
      metalness: 0.05,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.9,
      transparent: true,
      opacity: isSoftwareGl ? 0.38 : 1.0,
      ior: 1.65,
      thickness: 1.4,
      attenuationColor: new THREE.Color(0x10b981),
      attenuationDistance: 2.0,
      clearcoat: 1.0,
    });

    const disposables: Array<{ dispose: () => void }> = [
      titaniumMat,
      brushedSilverMat,
      darkSlateMat,
      emeraldGlowMat,
      cyanGlowMat,
      amberGlowMat,
      crystalCoreMat,
    ];

    // 6. Pedestal & Contact Shadow (Grounded bottom-center)
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const shadowTex = createContactShadowTexture();
    disposables.push(shadowTex);
    const shadowPlaneGeo = new THREE.PlaneGeometry(14, 14);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.62;
    stageGroup.add(shadowPlane);
    disposables.push(shadowPlaneGeo, shadowPlaneMat);

    // Multi-part pedestal (Base plinth + Bevel collar + Calibrated Grid Plate)
    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.y = -1.6;
    stageGroup.add(pedestalGroup);

    const plinthGeo = new THREE.CylinderGeometry(3.6, 4.1, 0.28, 48);
    const plinthMesh = new THREE.Mesh(plinthGeo, darkSlateMat);
    plinthMesh.position.y = 0.14;
    plinthMesh.receiveShadow = true;
    pedestalGroup.add(plinthMesh);

    const collarGeo = new THREE.TorusGeometry(3.62, 0.045, 16, 72);
    const collarMesh = new THREE.Mesh(collarGeo, brushedSilverMat);
    collarMesh.rotation.x = Math.PI / 2;
    collarMesh.position.y = 0.28;
    pedestalGroup.add(collarMesh);

    const gridTex = createPedestalGridTexture();
    gridTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const gridPlateGeo = new THREE.CircleGeometry(3.55, 64);
    const gridPlateMat = new THREE.MeshBasicMaterial({
      map: gridTex,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const gridPlate = new THREE.Mesh(gridPlateGeo, gridPlateMat);
    gridPlate.rotation.x = -Math.PI / 2;
    gridPlate.position.y = 0.305;
    pedestalGroup.add(gridPlate);
    disposables.push(plinthGeo, collarGeo, gridTex, gridPlateGeo, gridPlateMat);

    // 7. Hero Composite 1: Bio-Neural Helix Spine + Gyroscope Core
    const helixGroup = new THREE.Group();
    helixGroup.position.y = 0.45;
    stageGroup.add(helixGroup);

    const helixPtsA: THREE.Vector3[] = [];
    const helixPtsB: THREE.Vector3[] = [];
    const turns = 2.4;
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * Math.PI * 2 * turns;
      const y = (t - 0.5) * 3.4;
      const r = 0.65 * (0.85 + 0.15 * Math.sin(t * Math.PI));
      helixPtsA.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
      helixPtsB.push(new THREE.Vector3(Math.cos(angle + Math.PI) * r, y, Math.sin(angle + Math.PI) * r));
    }

    const curveA = new THREE.CatmullRomCurve3(helixPtsA);
    const curveB = new THREE.CatmullRomCurve3(helixPtsB);
    const strandGeoA = new THREE.TubeGeometry(curveA, 72, 0.042, 12, false);
    const strandGeoB = new THREE.TubeGeometry(curveB, 72, 0.042, 12, false);
    const strandA = new THREE.Mesh(strandGeoA, emeraldGlowMat);
    const strandB = new THREE.Mesh(strandGeoB, cyanGlowMat);
    strandA.castShadow = true;
    strandB.castShadow = true;
    helixGroup.add(strandA, strandB);
    disposables.push(strandGeoA, strandGeoB);

    // Instanced Base-Pair Rungs across the helix
    const rungCount = 24;
    const rungGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.24, 8);
    const rungInstanced = new THREE.InstancedMesh(rungGeo, brushedSilverMat, rungCount);
    for (let i = 0; i < rungCount; i++) {
      const t = (i + 0.5) / rungCount;
      const angle = t * Math.PI * 2 * turns;
      const y = (t - 0.5) * 3.4;
      _dummy.position.set(0, y, 0);
      _dummy.rotation.set(0, -angle, Math.PI / 2);
      _dummy.scale.set(1, 0.85 + 0.15 * Math.sin(t * Math.PI), 1);
      _dummy.updateMatrix();
      rungInstanced.setMatrixAt(i, _dummy.matrix);
    }
    rungInstanced.instanceMatrix.needsUpdate = true;
    rungInstanced.computeBoundingSphere();
    helixGroup.add(rungInstanced);
    disposables.push(rungGeo);

    // Central Optical Gyro Core (3-part composite)
    const coreAssembly = new THREE.Group();
    helixGroup.add(coreAssembly);
    const outerGimbalGeo = new THREE.TorusGeometry(1.12, 0.055, 16, 64);
    const outerGimbal = new THREE.Mesh(outerGimbalGeo, titaniumMat);
    const innerGimbalGeo = new THREE.TorusGeometry(0.92, 0.032, 14, 64);
    const innerGimbal = new THREE.Mesh(innerGimbalGeo, brushedSilverMat);
    const crystalSphereGeo = new THREE.IcosahedronGeometry(0.42, 2);
    const crystalSphere = new THREE.Mesh(crystalSphereGeo, crystalCoreMat);
    coreAssembly.add(outerGimbal, innerGimbal, crystalSphere);
    disposables.push(outerGimbalGeo, innerGimbalGeo, crystalSphereGeo);

    // 8. Hero Composite 2: 4-Layer Ecosystem Orbital Rings (Interactive + Explodable)
    const layersGroup = new THREE.Group();
    stageGroup.add(layersGroup);

    const clickableMeshes: THREE.Object3D[] = [];
    const layerConfigs = [
      {
        label: 'Enterprise & Clinical AI (RAAVAN · OneCode · Easy Med)',
        radius: 2.05,
        tiltX: 0.24,
        tiltZ: -0.18,
        baseY: 0.85,
        explodeY: 1.85,
        mat: emeraldGlowMat,
      },
      {
        label: 'Human Potential & Mind (OneEd · OneUp · OneHD · OneS)',
        radius: 2.45,
        tiltX: -0.28,
        tiltZ: 0.22,
        baseY: 0.45,
        explodeY: 0.65,
        mat: cyanGlowMat,
      },
      {
        label: 'Physical Living Lab (PALAI Sanctuary · Vellore)',
        radius: 2.8,
        tiltX: 0.16,
        tiltZ: 0.28,
        baseY: 0.05,
        explodeY: -0.35,
        mat: amberGlowMat,
      },
      {
        label: 'Small Business & Merchant AI (Agentix One)',
        radius: 3.15,
        tiltX: -0.18,
        tiltZ: -0.22,
        baseY: -0.35,
        explodeY: -1.1,
        mat: brushedSilverMat,
      },
    ];

    const orbitRingGroups: Array<{
      group: THREE.Group;
      baseY: number;
      explodeY: number;
      speed: number;
      baseTiltX: number;
      baseTiltZ: number;
    }> = [];

    const podBodyGeo = new THREE.OctahedronGeometry(0.16, 1);
    const podCollarGeo = new THREE.TorusGeometry(0.21, 0.025, 10, 24);
    const hitProxyGeo = new THREE.SphereGeometry(0.38, 12, 12);
    const hitProxyMat = new THREE.MeshBasicMaterial({ visible: false });
    disposables.push(podBodyGeo, podCollarGeo, hitProxyGeo, hitProxyMat);

    layerConfigs.forEach((cfg, idx) => {
      const rg = new THREE.Group();
      rg.position.y = cfg.baseY;
      rg.rotation.set(cfg.tiltX, 0, cfg.tiltZ);
      layersGroup.add(rg);

      const trackGeo = new THREE.TorusGeometry(cfg.radius, 0.018, 10, 96);
      const trackMesh = new THREE.Mesh(trackGeo, titaniumMat);
      trackMesh.rotation.x = Math.PI / 2;
      rg.add(trackMesh);
      disposables.push(trackGeo);

      // Composite 3-part satellite node pod on each ring
      const podGroup = new THREE.Group();
      const angle = (idx / layerConfigs.length) * Math.PI * 2 + 0.5;
      podGroup.position.set(Math.cos(angle) * cfg.radius, 0, Math.sin(angle) * cfg.radius);

      const podBody = new THREE.Mesh(podBodyGeo, cfg.mat);
      const podCollar = new THREE.Mesh(podCollarGeo, titaniumMat);
      podCollar.rotation.x = Math.PI / 2;
      const hitProxy = new THREE.Mesh(hitProxyGeo, hitProxyMat);
      hitProxy.layers.set(1);
      hitProxy.userData.layerLabel = cfg.label;
      clickableMeshes.push(hitProxy);

      podGroup.add(podBody, podCollar, hitProxy);
      rg.add(podGroup);

      orbitRingGroups.push({
        group: rg,
        baseY: cfg.baseY,
        explodeY: cfg.explodeY,
        speed: 0.24 - idx * 0.035,
        baseTiltX: cfg.tiltX,
        baseTiltZ: cfg.tiltZ,
      });
    });

    // 9. Hero Composite 3: India–Dubai Geodesic Corridor & Capital/Market Pillars
    const bridgeGroup = new THREE.Group();
    stageGroup.add(bridgeGroup);

    const indiaAnchor = new THREE.Vector3(-3.3, -1.25, 1.1);
    const dubaiAnchor = new THREE.Vector3(3.3, -1.25, -0.8);
    const arcMid = new THREE.Vector3(0.0, 2.55, 0.2);

    // Beacon towers (Composite plinth + spire)
    const beaconBaseGeo = new THREE.CylinderGeometry(0.24, 0.32, 0.26, 20);
    const beaconSpireGeo = new THREE.ConeGeometry(0.1, 0.42, 16);
    disposables.push(beaconBaseGeo, beaconSpireGeo);

    [indiaAnchor, dubaiAnchor].forEach((anchor, i) => {
      const bGroup = new THREE.Group();
      bGroup.position.copy(anchor);
      const bBase = new THREE.Mesh(beaconBaseGeo, titaniumMat);
      const bSpire = new THREE.Mesh(beaconSpireGeo, i === 0 ? emeraldGlowMat : cyanGlowMat);
      bSpire.position.y = 0.34;
      bGroup.add(bBase, bSpire);
      bridgeGroup.add(bGroup);
    });

    const bridgeCurve = new THREE.CatmullRomCurve3([indiaAnchor, arcMid, dubaiAnchor]);
    const bridgeTubeGeo = new THREE.TubeGeometry(bridgeCurve, 64, 0.024, 10, false);
    const bridgeTube = new THREE.Mesh(bridgeTubeGeo, cyanGlowMat);
    bridgeGroup.add(bridgeTube);
    disposables.push(bridgeTubeGeo);

    // Animated Data Packets along Geodesic Bridge (Instanced)
    const packetCount = 12;
    const packetGeo = new THREE.SphereGeometry(0.055, 10, 10);
    const packetInstanced = new THREE.InstancedMesh(packetGeo, emeraldGlowMat, packetCount);
    packetInstanced.frustumCulled = false;
    bridgeGroup.add(packetInstanced);
    disposables.push(packetGeo);

    // 5 Capital / Market Bar Pillars arranged along an arc behind/around the pedestal
    const pillarsGroup = new THREE.Group();
    stageGroup.add(pillarsGroup);

    const pillarMeshes: Array<{ bar: THREE.Mesh; cap: THREE.Mesh }> = [];
    const pillarBaseGeo = new THREE.BoxGeometry(0.42, 0.14, 0.42);
    const pillarBarGeo = new THREE.BoxGeometry(0.32, 1, 0.32); // scaled on Y
    const pillarCapGeo = new THREE.BoxGeometry(0.36, 0.07, 0.36);
    disposables.push(pillarBaseGeo, pillarBarGeo, pillarCapGeo);

    for (let i = 0; i < 5; i++) {
      const angle = THREE.MathUtils.degToRad(-55 + i * 27.5);
      const radius = 3.9;
      const pGroup = new THREE.Group();
      pGroup.position.set(Math.sin(angle) * radius, -1.6, -Math.cos(angle) * radius);
      pGroup.rotation.y = -angle;

      const pBase = new THREE.Mesh(pillarBaseGeo, titaniumMat);
      pBase.position.y = 0.07;

      const pBar = new THREE.Mesh(pillarBarGeo, i % 2 === 0 ? emeraldGlowMat : cyanGlowMat);
      pBar.position.y = 0.14 + 0.5;

      const pCap = new THREE.Mesh(pillarCapGeo, brushedSilverMat);
      pCap.position.y = 1.18;

      pGroup.add(pBase, pBar, pCap);
      pillarsGroup.add(pGroup);
      pillarMeshes.push({ bar: pBar, cap: pCap });
    }

    // 10. Ambient Instanced Halo Lattice (160 subtle star/data points)
    const haloCount = 160;
    const haloGeo = new THREE.OctahedronGeometry(0.032, 0);
    const haloMat = new THREE.MeshBasicMaterial({ color: 0x64748b });
    const haloInstanced = new THREE.InstancedMesh(haloGeo, haloMat, haloCount);
    for (let i = 0; i < haloCount; i++) {
      const r = 6.5 + (i % 7) * 0.9;
      const theta = i * 2.39996;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / haloCount);
      _dummy.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) * 0.65 + 0.5,
        r * Math.sin(phi) * Math.sin(theta),
      );
      const s = 0.6 + (i % 4) * 0.25;
      _dummy.scale.set(s, s, s);
      _dummy.updateMatrix();
      haloInstanced.setMatrixAt(i, _dummy.matrix);
    }
    haloInstanced.instanceMatrix.needsUpdate = true;
    haloInstanced.computeBoundingSphere();
    scene.add(haloInstanced);
    disposables.push(haloGeo, haloMat);

    // Pre-warm shaders on hardware GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // 11. OrbitControls & Raycasting
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4.2;
    controls.maxDistance = 16;
    controls.maxPolarAngle = Math.PI * 0.54;
    controls.minPolarAngle = 0.2;
    controls.target.set(...chapterRef.current.cameraPreset.target);

    const onControlsStart = () => {
      cameraAnimatingRef.current = false;
    };
    controls.addEventListener('start', onControlsStart);

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    let lastMoveCheck = 0;

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _rayMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastMoveCheck < 55) return;
      lastMoveCheck = now;
      updatePointer(e);
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const label = hits[0].object.userData.layerLabel as string;
        setHoveredNode(label);
        renderer.domElement.style.cursor = 'pointer';
      } else {
        setHoveredNode(null);
        renderer.domElement.style.cursor = 'grab';
      }
    };

    const onPointerClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _rayMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0 && onNodeSelectRef.current) {
        onNodeSelectRef.current(hits[0].object.userData.layerLabel as string);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('click', onPointerClick);

    const onContextLost = (ev: Event) => {
      ev.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // 12. Resize Handler
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // 13. Animation Loop with Software-WebGL afterDraw Pacing
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let currentExplode = 0;
    let dampedScroll = 0;
    const currentPillarScales = [0.6, 0.5, 0.7, 0.45, 0.4];

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const chapter = chapterRef.current;

      // Damped user scroll responsiveness (0..1)
      dampedScroll = THREE.MathUtils.damp(dampedScroll, scrollProgressRef.current, 5.2, delta);
      stageGroup.rotation.y = dampedScroll * Math.PI * 0.45;
      stageGroup.position.y = THREE.MathUtils.lerp(0.1, -0.35, dampedScroll);

      // Smooth camera transition toward active chapter preset (cancelled if user drags)
      if (cameraAnimatingRef.current) {
        _targetCamPos.set(...chapter.cameraPreset.pos);
        _targetCamPos.y += (dampedScroll - 0.5) * 0.65;
        _targetLook.set(...chapter.cameraPreset.target);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 3.6, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 3.6, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 3.6, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, 4.2, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, 4.2, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, 4.2, delta);

        if (camera.position.distanceTo(_targetCamPos) < 0.04) {
          cameraAnimatingRef.current = false;
        }
      }

      controls.autoRotate = !isSoftwareGl && autoOrbitRef.current && !cameraAnimatingRef.current;
      controls.autoRotateSpeed = 0.55;
      controls.update();

      // Animate Bio-Neural Helix & Gyro Core (modulated by scroll)
      helixGroup.rotation.y = elapsed * 0.22 + dampedScroll * 1.4;
      outerGimbal.rotation.x = elapsed * 0.35 + dampedScroll * 0.6;
      outerGimbal.rotation.y = elapsed * 0.28;
      innerGimbal.rotation.y = -elapsed * 0.45 - dampedScroll * 0.8;
      innerGimbal.rotation.z = elapsed * 0.22;
      crystalSphere.rotation.y = -elapsed * 0.5;

      // Smooth Exploded-View Layer Separation
      const targetExplode = explodedRef.current || chapter.sceneMode === 'exploded' ? 1 : 0;
      currentExplode = THREE.MathUtils.damp(currentExplode, targetExplode, 4.5, delta);

      orbitRingGroups.forEach((item, rIdx) => {
        item.group.position.y = THREE.MathUtils.lerp(item.baseY, item.explodeY, currentExplode);
        item.group.rotation.y = elapsed * item.speed + dampedScroll * (0.4 + rIdx * 0.12);
        item.group.rotation.x = THREE.MathUtils.lerp(item.baseTiltX, 0.04, currentExplode);
        item.group.rotation.z = THREE.MathUtils.lerp(item.baseTiltZ, 0.0, currentExplode);
      });

      // Animate Geodesic UAE-India Data Packets
      for (let i = 0; i < packetCount; i++) {
        const u = (elapsed * 0.18 + i / packetCount) % 1;
        bridgeCurve.getPointAt(u, _packetPos);
        _dummy.position.copy(_packetPos);
        const pulseScale = 0.75 + 0.35 * Math.sin(u * Math.PI);
        _dummy.scale.set(pulseScale, pulseScale, pulseScale);
        _dummy.rotation.set(0, 0, 0);
        _dummy.updateMatrix();
        packetInstanced.setMatrixAt(i, _dummy.matrix);
      }
      packetInstanced.instanceMatrix.needsUpdate = true;

      // Animate 5 Capital / Market Pillars
      const isCapitalOrMarket =
        chapter.sceneMode === 'capital' ||
        chapter.sceneMode === 'uae-bridge' ||
        chapter.sceneMode === 'dubai';
      const targetHeights = fundHeightsRef.current;
      pillarMeshes.forEach((p, idx) => {
        const baseScale = isCapitalOrMarket ? 0.8 + (targetHeights[idx] ?? 0.5) * 2.2 : 0.45 + idx * 0.16;
        currentPillarScales[idx] = THREE.MathUtils.damp(currentPillarScales[idx], baseScale, 4.0, delta);
        const h = currentPillarScales[idx];
        p.bar.scale.y = h;
        p.bar.position.y = 0.14 + h * 0.5;
        p.cap.position.y = 0.14 + h + 0.035;
      });

      haloInstanced.rotation.y = elapsed * 0.025;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', onControlsStart);
      controls.dispose();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('click', onPointerClick);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      disposables.forEach((dObj) => dObj.dispose());
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#06090F]">
      <div ref={mountRef} className="w-full h-full" />

      {/* Subtle radial vignette for contrast legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,transparent_32%,rgba(6,9,15,0.72)_100%)]"
      />

      {/* Interactive 3D hover tooltip */}
      {hoveredNode && (
        <div className="pointer-events-none fixed top-20 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-lg bg-[#0D1520]/95 border border-emerald-500/35 text-xs font-medium text-emerald-200 shadow-lg">
          Click 3D Node: {hoveredNode}
        </div>
      )}

      {/* WebGL Context Lost Fallback */}
      {contextLost && (
        <div className="fixed inset-0 z-10 flex items-center justify-center bg-[#06090F] text-slate-300 text-sm">
          3D Viewport suspended — presentation deck remains fully interactive.
        </div>
      )}
    </div>
  );
}
