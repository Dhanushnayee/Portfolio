import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ThreeCanvasProps {
  currentSection?: string;
}

export const ThreeCanvas: React.FC<ThreeCanvasProps> = ({ currentSection = 'hero' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shaderMode, setShaderMode] = useState<'synapse' | 'matrix' | 'quantum'>('synapse');
  const [isPaused, setIsPaused] = useState(false);
  const isPausedRef = useRef(false);
  isPausedRef.current = isPaused;

  const modeRef = useRef(shaderMode);
  modeRef.current = shaderMode;

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06090e, 0.0018);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 85;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Group for entire interactive 3D world
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // 1. Quantum Holographic Core (Icosahedron + Torus rings)
    const coreGroup = new THREE.Group();
    worldGroup.add(coreGroup);
    coreGroup.position.set(28, 5, 0); // positioned nicely to balance hero content on wide screens

    // Inner Icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(12, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    coreGroup.add(icoMesh);

    // Inner glowing sphere
    const glowGeo = new THREE.SphereGeometry(6, 16, 16);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0x0099ff,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const glowSphere = new THREE.Mesh(glowGeo, glowMat);
    coreGroup.add(glowSphere);

    // Outer rotating orbital rings
    const ring1Geo = new THREE.TorusGeometry(18, 0.2, 16, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.6,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    coreGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(22, 0.15, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    coreGroup.add(ring2);

    // 2. Interactive Neural Particle Field
    const particleCount = 1400;
    const posArray = new Float32Array(particleCount * 3);
    const scaleArray = new Float32Array(particleCount);
    const originalPos = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      const x = (Math.random() - 0.5) * 220;
      const y = (Math.random() - 0.5) * 160;
      const z = (Math.random() - 0.5) * 140;
      posArray[i] = x;
      posArray[i + 1] = y;
      posArray[i + 2] = z;

      originalPos[i] = x;
      originalPos[i + 1] = y;
      originalPos[i + 2] = z;

      scaleArray[i / 3] = Math.random() * 2.5 + 1.0;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeo.setAttribute('aScale', new THREE.BufferAttribute(scaleArray, 1));

    // Custom Shader Material for glowing cyber particles
    const particleShaderMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor1: { value: new THREE.Color(0x00f0ff) },
        uColor2: { value: new THREE.Color(0x0055ff) },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uMode: { value: 0.0 }
      },
      vertexShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uMode;
        attribute float aScale;
        varying vec3 vPosition;
        varying float vAlpha;

        void main() {
          vPosition = position;
          vec3 pos = position;

          // Wave displacement based on mode
          if (uMode < 0.5) {
            // Synapse mode
            pos.y += sin(pos.x * 0.05 + uTime * 1.5) * 3.5;
            pos.z += cos(pos.y * 0.05 + uTime * 1.2) * 3.0;
          } else if (uMode < 1.5) {
            // Matrix stream mode
            pos.y = mod(pos.y - uTime * 25.0 + 80.0, 160.0) - 80.0;
          } else {
            // Quantum ripple
            float dist = length(pos.xy);
            pos.z += sin(dist * 0.08 - uTime * 2.5) * 6.0;
          }

          // Subtle mouse attraction
          vec2 mouseOffset = (pos.xy - uMouse * 50.0);
          float mouseDist = length(mouseOffset);
          if (mouseDist < 35.0) {
            pos.xy += normalize(mouseOffset) * (35.0 - mouseDist) * 0.3;
          }

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aScale * (120.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;

          vAlpha = clamp(1.0 - (-mvPosition.z / 140.0), 0.2, 0.95);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        varying vec3 vPosition;
        varying float vAlpha;

        void main() {
          // Circular particle shape with soft glow
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          
          float strength = 1.0 - (dist * 2.0);
          strength = pow(strength, 1.8);

          vec3 color = mix(uColor1, uColor2, sin(vPosition.x * 0.02) * 0.5 + 0.5);
          gl_FragColor = vec4(color, strength * vAlpha);
        }
      `
    });

    const particleSystem = new THREE.Points(particlesGeo, particleShaderMaterial);
    worldGroup.add(particleSystem);

    // 3. Cyber Wireframe Ground Grid
    const gridHelper = new THREE.GridHelper(260, 40, 0x00f0ff, 0x0e243a);
    gridHelper.position.y = -45;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.22;
    worldGroup.add(gridHelper);

    // Mouse Tracking with smooth lerping
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;
      targetMouseX = x;
      targetMouseY = y;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Window Resize Handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);

      // Re-adjust core position for mobile vs desktop
      if (newWidth < 768) {
        coreGroup.position.set(0, 18, -10);
      } else {
        coreGroup.position.set(32, 6, 0);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (isPausedRef.current) return;

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerping
      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      // Update shader uniforms
      particleShaderMaterial.uniforms.uTime.value = elapsedTime;
      particleShaderMaterial.uniforms.uMouse.value.set(currentMouseX, currentMouseY);

      const modeNum = modeRef.current === 'synapse' ? 0.0 : modeRef.current === 'matrix' ? 1.0 : 2.0;
      particleShaderMaterial.uniforms.uMode.value = modeNum;

      // Rotate Quantum Core
      icoMesh.rotation.x = elapsedTime * 0.45;
      icoMesh.rotation.y = elapsedTime * 0.6;

      glowSphere.rotation.y = -elapsedTime * 0.3;

      ring1.rotation.x = Math.PI / 3 + elapsedTime * 0.35;
      ring1.rotation.y = elapsedTime * 0.2;

      ring2.rotation.y = Math.PI / 4 - elapsedTime * 0.3;
      ring2.rotation.z = elapsedTime * 0.25;

      // Dynamic parallax based on mouse
      worldGroup.rotation.y = currentMouseX * 0.18;
      worldGroup.rotation.x = -currentMouseY * 0.12;

      // Subtle float animation
      coreGroup.position.y = (window.innerWidth < 768 ? 18 : 6) + Math.sin(elapsedTime * 1.5) * 2.5;

      // Grid wave ripple
      gridHelper.position.z = (elapsedTime * 8) % (260 / 40);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      glowGeo.dispose();
      glowMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particlesGeo.dispose();
      particleShaderMaterial.dispose();
      gridHelper.geometry.dispose();
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Three.js Canvas Container */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full" />

      {/* Sleek 3D Control HUD Badge */}
      <div className="absolute top-24 right-4 md:right-8 z-20 pointer-events-auto flex items-center gap-2 bg-[#080d17]/85 backdrop-blur-md px-3 py-1.5 rounded-full border border-cyan-500/30 text-xs text-slate-300 shadow-[0_0_20px_rgba(0,240,255,0.15)] font-tech">
        <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-ping mr-1" />
        <span className="text-cyan-400 font-semibold tracking-wider">3D SHADER:</span>
        <button
          onClick={() => setShaderMode('synapse')}
          className={`px-2 py-0.5 rounded transition-all ${
            shaderMode === 'synapse' ? 'bg-cyan-500/30 text-cyan-300 border border-cyan-400/50' : 'hover:text-cyan-300'
          }`}
          title="Neural Synapse Mode"
        >
          Synapse
        </button>
        <button
          onClick={() => setShaderMode('matrix')}
          className={`px-2 py-0.5 rounded transition-all ${
            shaderMode === 'matrix' ? 'bg-cyan-500/30 text-cyan-300 border border-cyan-400/50' : 'hover:text-cyan-300'
          }`}
          title="Matrix Rain Stream"
        >
          Matrix
        </button>
        <button
          onClick={() => setShaderMode('quantum')}
          className={`px-2 py-0.5 rounded transition-all ${
            shaderMode === 'quantum' ? 'bg-cyan-500/30 text-cyan-300 border border-cyan-400/50' : 'hover:text-cyan-300'
          }`}
          title="Quantum Ripple"
        >
          Quantum
        </button>
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="ml-1 text-slate-400 hover:text-cyan-300 px-1.5 py-0.5 text-[10px] border border-slate-700 rounded"
          title={isPaused ? 'Resume 3D' : 'Pause 3D for performance'}
        >
          {isPaused ? '▶' : '⏸'}
        </button>
      </div>

      {/* Cyber ambient glow vignette layers */}
      <div className="absolute inset-0 bg-radial-vignette opacity-80 pointer-events-none" />
      <div className="absolute inset-0 bg-cyber-grid opacity-25 pointer-events-none" />
    </div>
  );
};
