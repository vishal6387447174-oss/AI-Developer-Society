import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface NeuralCanvas3DProps {
  enabled: boolean;
  particlesEnabled: boolean;
}

function createRadialGlowTexture(innerHex: string, midHex: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, innerHex);
    grad.addColorStop(0.35, midHex);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function buildStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x050814);

  const panelGeo = new THREE.PlaneGeometry(8, 8);
  const panels: { pos: [number, number, number]; rot: [number, number, number]; color: number; intensity: number }[] = [
    { pos: [-5, 4, 4], rot: [0.4, 0.7, 0], color: 0x38bdf8, intensity: 3.2 },
    { pos: [6, 2, 3], rot: [0.1, -0.9, 0], color: 0x3b82f6, intensity: 2.6 },
    { pos: [0, -5, 4], rot: [-0.9, 0, 0], color: 0x8b5cf6, intensity: 2.0 },
    { pos: [0, 6, -4], rot: [0.8, Math.PI, 0], color: 0xe0f2fe, intensity: 2.2 },
  ];

  const createdMats: THREE.Material[] = [];
  for (const p of panels) {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(p.color).multiplyScalar(p.intensity),
      side: THREE.DoubleSide,
    });
    createdMats.push(mat);
    const mesh = new THREE.Mesh(panelGeo, mat);
    mesh.position.set(...p.pos);
    mesh.rotation.set(...p.rot);
    envScene.add(mesh);
  }

  const target = pmrem.fromScene(envScene, 0.04);
  panelGeo.dispose();
  createdMats.forEach((m) => m.dispose());
  pmrem.dispose();
  return target;
}

export const NeuralCanvas3D: React.FC<NeuralCanvas3DProps> = ({
  enabled,
  particlesEnabled,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    if (!enabled) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;

    try {
      const width = container.clientWidth || 480;
      const height = container.clientHeight || 420;

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x060914, 0.065);

      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.15, 6.2);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;

      const envTarget = buildStudioEnvironment(renderer);
      scene.environment = envTarget.texture;

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Studio Three-Point + Rim Lighting
      const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.45);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xe0f2fe, 2.2);
      keyLight.position.set(4, 5, 5);
      scene.add(keyLight);

      const cyanRim = new THREE.PointLight(0x22d3ee, 5.5, 14);
      cyanRim.position.set(-3.4, 2.4, 2.5);
      scene.add(cyanRim);

      const violetRim = new THREE.PointLight(0x8b5cf6, 4.8, 14);
      violetRim.position.set(3.2, -2.6, 2.2);
      scene.add(violetRim);

      const coreLight = new THREE.PointLight(0x3b82f6, 3.8, 8);
      coreLight.position.set(0, 0, 0);
      scene.add(coreLight);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // 1. Realistic Liquid-Glass / Obsidian Nucleus
      const nucleusGeo = new THREE.IcosahedronGeometry(0.92, 4);
      const basePositions = new Float32Array(nucleusGeo.attributes.position.array);
      const nucleusMat = new THREE.MeshPhysicalMaterial({
        color: 0x0b1630,
        emissive: 0x1d4ed8,
        emissiveIntensity: 0.65,
        metalness: 0.25,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        ior: 1.55,
        reflectivity: 0.95,
      });
      const nucleusMesh = new THREE.Mesh(nucleusGeo, nucleusMat);
      rootGroup.add(nucleusMesh);

      // Atmospheric volumetric halo sprite behind the core
      const glowTex = createRadialGlowTexture(
        'rgba(34, 211, 238, 0.55)',
        'rgba(59, 130, 246, 0.18)'
      );
      const haloMat = new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const haloSprite = new THREE.Sprite(haloMat);
      haloSprite.scale.set(4.6, 4.6, 1);
      rootGroup.add(haloSprite);

      // 2. Geodesic Structural Cage (subtle brushed alloy)
      const cageGeo = new THREE.IcosahedronGeometry(1.48, 2);
      const cageWire = new THREE.EdgesGeometry(cageGeo, 12);
      const cageMat = new THREE.LineBasicMaterial({
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.24,
      });
      const cageLines = new THREE.LineSegments(cageWire, cageMat);
      rootGroup.add(cageLines);

      // 3. Precision Brushed-Titanium Gyroscopic Rings
      const ringGeo1 = new THREE.TorusGeometry(1.92, 0.028, 24, 140);
      const ringGeo2 = new THREE.TorusGeometry(2.26, 0.022, 24, 140);
      const ringGeo3 = new THREE.TorusGeometry(2.58, 0.016, 20, 140);

      const titaniumMat = new THREE.MeshPhysicalMaterial({
        color: 0x1e293b,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.18,
        metalness: 0.92,
        roughness: 0.18,
        clearcoat: 0.85,
      });
      const cyanAlloyMat = new THREE.MeshPhysicalMaterial({
        color: 0x0f172a,
        emissive: 0x22d3ee,
        emissiveIntensity: 0.35,
        metalness: 0.88,
        roughness: 0.15,
        clearcoat: 0.9,
      });
      const violetAlloyMat = new THREE.MeshPhysicalMaterial({
        color: 0x1e1b4b,
        emissive: 0x8b5cf6,
        emissiveIntensity: 0.3,
        metalness: 0.88,
        roughness: 0.2,
        clearcoat: 0.85,
      });

      const ring1 = new THREE.Mesh(ringGeo1, cyanAlloyMat);
      ring1.rotation.set(Math.PI / 3.2, 0.3, 0);
      rootGroup.add(ring1);

      const ring2 = new THREE.Mesh(ringGeo2, titaniumMat);
      ring2.rotation.set(-Math.PI / 4, Math.PI / 5, 0);
      rootGroup.add(ring2);

      const ring3 = new THREE.Mesh(ringGeo3, violetAlloyMat);
      ring3.rotation.set(Math.PI / 2.2, -Math.PI / 3, 0.4);
      rootGroup.add(ring3);

      // 4. Glossy Synaptic Nodes + Connections + Traveling Light Packets
      const nodeCount = 38;
      const nodePositions: THREE.Vector3[] = [];
      const nodeGeo = new THREE.SphereGeometry(0.058, 20, 20);
      const nodeMatCyan = new THREE.MeshPhysicalMaterial({
        color: 0x67e8f9,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.95,
        metalness: 0.2,
        roughness: 0.1,
        clearcoat: 1.0,
      });
      const nodeMatBlue = new THREE.MeshPhysicalMaterial({
        color: 0x93c5fd,
        emissive: 0x3b82f6,
        emissiveIntensity: 0.85,
        metalness: 0.2,
        roughness: 0.1,
        clearcoat: 1.0,
      });
      const nodeMatViolet = new THREE.MeshPhysicalMaterial({
        color: 0xc4b5fd,
        emissive: 0x8b5cf6,
        emissiveIntensity: 0.85,
        metalness: 0.2,
        roughness: 0.1,
        clearcoat: 1.0,
      });

      for (let i = 0; i < nodeCount; i++) {
        const phi = Math.acos(-1 + (2 * i) / nodeCount);
        const theta = Math.sqrt(nodeCount * Math.PI) * phi;
        const r = 1.56 + (i % 3) * 0.22;
        const pos = new THREE.Vector3(
          r * Math.cos(theta) * Math.sin(phi),
          r * Math.sin(theta) * Math.sin(phi),
          r * Math.cos(phi)
        );
        nodePositions.push(pos);
        const mat = i % 3 === 0 ? nodeMatCyan : i % 3 === 1 ? nodeMatBlue : nodeMatViolet;
        const node = new THREE.Mesh(nodeGeo, mat);
        node.position.copy(pos);
        rootGroup.add(node);
      }

      const edges: Array<[THREE.Vector3, THREE.Vector3]> = [];
      const linePositions: number[] = [];
      for (let i = 0; i < nodePositions.length; i++) {
        for (let j = i + 1; j < nodePositions.length; j++) {
          if (nodePositions[i].distanceTo(nodePositions[j]) < 1.32) {
            edges.push([nodePositions[i], nodePositions[j]]);
            linePositions.push(
              nodePositions[i].x,
              nodePositions[i].y,
              nodePositions[i].z,
              nodePositions[j].x,
              nodePositions[j].y,
              nodePositions[j].z
            );
          }
        }
      }

      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.26,
      });
      rootGroup.add(new THREE.LineSegments(lineGeo, lineMat));

      // Traveling Synaptic Signal Packets
      const packetCount = Math.min(18, edges.length);
      const packetGeo = new THREE.SphereGeometry(0.032, 12, 12);
      const packetMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
      const packets = Array.from({ length: packetCount }, (_, idx) => {
        const mesh = new THREE.Mesh(packetGeo, packetMat);
        rootGroup.add(mesh);
        return {
          mesh,
          edgeIndex: Math.floor((idx / Math.max(1, packetCount)) * edges.length),
          t: Math.random(),
          speed: 0.008 + (idx % 4) * 0.003,
        };
      });

      // 5. Soft Optical Bokeh Particles (Circular Glow Texture)
      let particles: THREE.Points | null = null;
      let bokehTex: THREE.CanvasTexture | null = null;
      let pGeo: THREE.BufferGeometry | null = null;
      let pMat: THREE.PointsMaterial | null = null;

      if (particlesEnabled) {
        bokehTex = createRadialGlowTexture(
          'rgba(224, 242, 254, 0.95)',
          'rgba(34, 211, 238, 0.35)'
        );
        const pCount = 140;
        const pArr = new Float32Array(pCount * 3);
        for (let i = 0; i < pCount * 3; i++) {
          pArr[i] = (Math.random() - 0.5) * 10;
        }
        pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
        pMat = new THREE.PointsMaterial({
          map: bokehTex,
          size: 0.14,
          transparent: true,
          opacity: 0.72,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        particles = new THREE.Points(pGeo, pMat);
        scene.add(particles);
      }

      // Pointer Parallax + Drag-to-Orbit Inertia
      let targetRotX = 0.15;
      let targetRotY = 0;
      let targetCamX = 0;
      let isDragging = false;
      let lastPointerX = 0;
      let lastPointerY = 0;

      const onPointerDown = (e: PointerEvent) => {
        isDragging = true;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
      };
      const onPointerUp = () => {
        isDragging = false;
      };
      const onPointerMove = (e: PointerEvent) => {
        if (isDragging) {
          const dx = e.clientX - lastPointerX;
          const dy = e.clientY - lastPointerY;
          targetRotY += dx * 0.009;
          targetRotX += dy * 0.007;
          lastPointerX = e.clientX;
          lastPointerY = e.clientY;
        } else {
          const rect = container.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          targetRotX = ny * 0.45;
          targetCamX = nx * 0.45;
        }
      };

      container.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointerup', onPointerUp);
      container.addEventListener('pointermove', onPointerMove);

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 480;
        const h = container.clientHeight || 420;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      let voiceActive = false;
      const onVoiceState = (ev: Event) => {
        const detail = (ev as CustomEvent<{ active?: boolean }>).detail;
        voiceActive = Boolean(detail?.active);
      };
      window.addEventListener('ads-voice-state', onVoiceState);

      let time = 0;
      const tempVec = new THREE.Vector3();

      const animate = () => {
        frameId = requestAnimationFrame(animate);
        const speedMult = voiceActive ? 2.1 : 1.0;
        time += 0.018 * speedMult;

        if (!isDragging) {
          targetRotY += 0.0032 * speedMult;
        }

        rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.07;
        rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.07;
        camera.position.x += (targetCamX - camera.position.x) * 0.05;
        camera.lookAt(0, 0, 0);

        // Organic liquid-glass breathing vertex undulation on the inner nucleus
        const posAttr = nucleusGeo.attributes.position;
        for (let i = 0; i < posAttr.count; i++) {
          const bx = basePositions[i * 3];
          const by = basePositions[i * 3 + 1];
          const bz = basePositions[i * 3 + 2];
          const wave =
            1 +
            Math.sin(bx * 2.8 + time * 1.4) * 0.032 +
            Math.cos(by * 3.1 - time * 1.1) * 0.028;
          posAttr.setXYZ(i, bx * wave, by * wave, bz * wave);
        }
        posAttr.needsUpdate = true;
        nucleusGeo.computeVertexNormals();

        // Voice-reactive illumination
        nucleusMat.emissiveIntensity = voiceActive
          ? 0.95 + Math.sin(time * 4) * 0.35
          : 0.6 + Math.sin(time * 1.2) * 0.12;
        coreLight.intensity = voiceActive ? 5.6 + Math.sin(time * 4) * 1.5 : 3.8;

        const haloPulse = voiceActive ? 5.1 + Math.sin(time * 3.5) * 0.45 : 4.55 + Math.sin(time) * 0.18;
        haloSprite.scale.set(haloPulse, haloPulse, 1);

        // Gyroscopic rings motion
        ring1.rotation.z += 0.0045 * speedMult;
        ring1.rotation.x += 0.0012 * speedMult;
        ring2.rotation.y -= 0.0038 * speedMult;
        ring3.rotation.x += 0.0028 * speedMult;
        ring3.rotation.z -= 0.0022 * speedMult;

        // Synaptic light packets gliding between nodes
        if (edges.length > 0) {
          for (const pkt of packets) {
            pkt.t += pkt.speed * speedMult;
            if (pkt.t >= 1) {
              pkt.t = 0;
              pkt.edgeIndex = (pkt.edgeIndex + 7) % edges.length;
            }
            const [a, b] = edges[pkt.edgeIndex];
            tempVec.lerpVectors(a, b, pkt.t);
            pkt.mesh.position.copy(tempVec);
          }
        }

        if (particles) {
          particles.rotation.y -= 0.0007;
          particles.rotation.x += 0.00025;
        }

        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener('ads-voice-state', onVoiceState);
        container.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointerup', onPointerUp);
        container.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);

        envTarget.dispose();
        glowTex.dispose();
        bokehTex?.dispose();
        nucleusGeo.dispose();
        nucleusMat.dispose();
        haloMat.dispose();
        cageGeo.dispose();
        cageWire.dispose();
        cageMat.dispose();
        ringGeo1.dispose();
        ringGeo2.dispose();
        ringGeo3.dispose();
        titaniumMat.dispose();
        cyanAlloyMat.dispose();
        violetAlloyMat.dispose();
        nodeGeo.dispose();
        nodeMatCyan.dispose();
        nodeMatBlue.dispose();
        nodeMatViolet.dispose();
        lineGeo.dispose();
        lineMat.dispose();
        packetGeo.dispose();
        packetMat.dispose();
        pGeo?.dispose();
        pMat?.dispose();
        renderer?.dispose();
      };
    } catch {
      setWebglSupported(false);
    }
  }, [enabled, particlesEnabled]);

  // Graceful 2D animated SVG neural network fallback
  if (!enabled || !webglSupported) {
    return (
      <div className="relative flex h-full min-h-[340px] w-full items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-navy-900/90 via-navy-800/80 to-navy-950/90 p-6">
        <svg viewBox="0 0 360 360" className="h-72 w-72 opacity-90" aria-hidden="true">
          <defs>
            <linearGradient id="fallbackNet" x1="0" y1="0" x2="360" y2="360" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="50%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <circle cx="180" cy="180" r="130" stroke="url(#fallbackNet)" strokeOpacity="0.25" strokeWidth="1.5" fill="none" strokeDasharray="6 6" />
          <circle cx="180" cy="180" r="88" stroke="url(#fallbackNet)" strokeOpacity="0.4" strokeWidth="1.5" fill="none" />
          <polygon points="180,52 291,116 291,244 180,308 69,244 69,116" stroke="url(#fallbackNet)" strokeOpacity="0.45" strokeWidth="1.5" fill="none" />
          <line x1="180" y1="52" x2="180" y2="308" stroke="#22D3EE" strokeOpacity="0.2" />
          <line x1="69" y1="116" x2="291" y2="244" stroke="#3B82F6" strokeOpacity="0.2" />
          <line x1="291" y1="116" x2="69" y2="244" stroke="#8B5CF6" strokeOpacity="0.2" />
          {[
            [180, 52],
            [291, 116],
            [291, 244],
            [180, 308],
            [69, 244],
            [69, 116],
            [180, 180],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx === 6 ? 9 : 5} fill="url(#fallbackNet)" />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive physically-based 3D neural core visualization"
      className="h-[360px] w-full cursor-grab active:cursor-grabbing sm:h-[440px]"
    />
  );
};
