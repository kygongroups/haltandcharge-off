import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Imperative Three.js scene (no R3F JSX) - bypasses visual-edits babel plugin
 * which injects debug attrs that conflict with R3F's applyProps.
 */
export default function HeroCanvas() {
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const w = () => container.clientWidth;
    const h = () => container.clientHeight;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setSize(w(), h());
    renderer.setClearColor(0x050505, 0);
    container.appendChild(renderer.domElement);

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x050505, 6, 18);

    // Camera
    const camera = new THREE.PerspectiveCamera(42, w() / h(), 0.1, 100);
    camera.position.set(0, 1.1, 5.5);
    camera.lookAt(0, 0.4, 0);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.45));
    const dir = new THREE.DirectionalLight(0xffffff, 1.4);
    dir.position.set(5, 6, 4);
    scene.add(dir);
    const dirGreen = new THREE.DirectionalLight(0x00ff66, 0.7);
    dirGreen.position.set(-4, 3, -2);
    scene.add(dirGreen);
    const rimLight = new THREE.DirectionalLight(0x66ccff, 0.35);
    rimLight.position.set(2, 4, -5);
    scene.add(rimLight);

    // Floor
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.MeshStandardMaterial({ color: 0x050505, metalness: 0.6, roughness: 0.7 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.55;
    scene.add(floor);

    // Neon grid
    const gridSize = 30;
    const div = 30;
    const step = gridSize / div;
    const half = gridSize / 2;
    const positions = [];
    for (let i = 0; i <= div; i++) {
      const v = -half + i * step;
      positions.push(-half, 0, v, half, 0, v);
      positions.push(v, 0, -half, v, 0, half);
    }
    const gridGeo = new THREE.BufferGeometry();
    gridGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    const grid = new THREE.LineSegments(
      gridGeo,
      new THREE.LineBasicMaterial({ color: 0x00ff66, transparent: true, opacity: 0.35 })
    );
    grid.position.y = -0.549;
    scene.add(grid);

    // ===== Stylized Car =====
    const carGroup = new THREE.Group();
    carGroup.position.set(0.6, -0.55, 0);

    const matBodyDark = new THREE.MeshStandardMaterial({ color: 0x2a2e2c, metalness: 0.85, roughness: 0.35 });
    const matBodyDarker = new THREE.MeshStandardMaterial({ color: 0x1a1d1c, metalness: 0.8, roughness: 0.3 });

    const bodyLow = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.55, 1.4), matBodyDark);
    bodyLow.position.y = 0.35;
    carGroup.add(bodyLow);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.5, 1.25), matBodyDarker);
    cabin.position.set(-0.05, 0.85, 0);
    carGroup.add(cabin);

    const roofSlant = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.4, 1.2), matBodyDarker);
    roofSlant.position.set(0.85, 0.78, 0);
    roofSlant.rotation.z = -0.3;
    carGroup.add(roofSlant);

    // Headlight neon strip
    const headlightMat = new THREE.MeshStandardMaterial({ color: 0x00ff66, emissive: 0x00ff66, emissiveIntensity: 2.4, toneMapped: false });
    const headlight = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 1.0), headlightMat);
    headlight.position.set(1.62, 0.4, 0);
    carGroup.add(headlight);
    const headLight = new THREE.PointLight(0x00ff66, 1.2, 3);
    headLight.position.set(1.7, 0.4, 0);
    carGroup.add(headLight);

    // Tail
    const tailMat = new THREE.MeshStandardMaterial({ color: 0xff2244, emissive: 0xff2244, emissiveIntensity: 1.1, toneMapped: false });
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.06, 1.0), tailMat);
    tail.position.set(-1.62, 0.45, 0);
    carGroup.add(tail);

    // Windows
    const winMat = new THREE.MeshStandardMaterial({ color: 0x101412, metalness: 1, roughness: 0.05, transparent: true, opacity: 0.6 });
    [0.63, -0.63].forEach((z) => {
      const win = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.42, 0.02), winMat);
      win.position.set(-0.05, 0.86, z);
      carGroup.add(win);
    });

    // Wheels
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, metalness: 0.5, roughness: 0.7 });
    const wheels = [];
    const wheelPos = [
      [1.05, 0.0, 0.78],
      [-1.05, 0.0, 0.78],
      [1.05, 0.0, -0.78],
      [-1.05, 0.0, -0.78],
    ];
    wheelPos.forEach((p) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 28), wheelMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(p[0], p[1], p[2]);
      carGroup.add(wheel);
      wheels.push(wheel);
    });

    // Underglow
    const underLight = new THREE.PointLight(0x00ff66, 1.4, 4);
    underLight.position.set(0, -0.2, 0);
    carGroup.add(underLight);

    const underglow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 1.4),
      new THREE.MeshBasicMaterial({ color: 0x00ff66, transparent: true, opacity: 0.18 })
    );
    underglow.rotation.x = -Math.PI / 2;
    underglow.position.y = -0.05;
    carGroup.add(underglow);

    scene.add(carGroup);

    // ===== Charger =====
    const chargerGroup = new THREE.Group();
    chargerGroup.position.set(-2.2, -0.55, 0);

    const base = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.1, 0.7),
      new THREE.MeshStandardMaterial({ color: 0x1a1c1a, metalness: 0.8, roughness: 0.4 })
    );
    base.position.y = 0.05;
    chargerGroup.add(base);

    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.6, 0.45), matBodyDarker);
    pillar.position.y = 0.85;
    chargerGroup.add(pillar);

    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.32, 0.4),
      new THREE.MeshStandardMaterial({ color: 0x00ff66, emissive: 0x00ff66, emissiveIntensity: 1.2, toneMapped: false })
    );
    screen.position.set(0, 1.25, 0.231);
    chargerGroup.add(screen);

    const ringMat = new THREE.MeshStandardMaterial({ color: 0x00ff66, emissive: 0x00ff66, emissiveIntensity: 2, toneMapped: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.025, 16, 64), ringMat);
    ring.position.y = 1.7;
    ring.rotation.x = Math.PI / 2;
    chargerGroup.add(ring);

    const chargerLight = new THREE.PointLight(0x00ff66, 2, 3);
    chargerLight.position.set(0, 1.4, 0.4);
    chargerGroup.add(chargerLight);

    // Cable
    const from = new THREE.Vector3(0.25, 1.05, 0);
    const to = new THREE.Vector3(2.4, 0.55, 0);
    const mid = from.clone().lerp(to, 0.5);
    mid.y -= 0.55;
    const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
    const cableGeo = new THREE.TubeGeometry(curve, 48, 0.04, 12, false);
    const cableMat = new THREE.MeshStandardMaterial({ color: 0x00ff66, emissive: 0x00ff66, emissiveIntensity: 1.4, toneMapped: false });
    const cable = new THREE.Mesh(cableGeo, cableMat);
    chargerGroup.add(cable);

    scene.add(chargerGroup);

    // ===== Particles =====
    const particleCount = 80;
    const partArr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      partArr[i * 3] = (Math.random() - 0.5) * 14;
      partArr[i * 3 + 1] = Math.random() * 4;
      partArr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute("position", new THREE.Float32BufferAttribute(partArr, 3));
    const particles = new THREE.Points(
      partGeo,
      new THREE.PointsMaterial({ color: 0x00ff66, size: 0.05, transparent: true, opacity: 0.85, sizeAttenuation: true })
    );
    scene.add(particles);

    // Mouse tracking
    const onMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      mouseRef.current = { x, y: -y };
    };
    container.addEventListener("mousemove", onMove);

    // Resize
    const onResize = () => {
      renderer.setSize(w(), h());
      camera.aspect = w() / h();
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    // Animation
    const clock = new THREE.Clock();
    let raf;
    const animate = () => {
      const t = clock.getElapsedTime();
      const dt = clock.getDelta();

      // Spin wheels
      wheels.forEach((wh) => { wh.rotation.x += dt * 0.8; });

      // Float car
      carGroup.position.y = -0.55 + Math.sin(t * 0.7) * 0.04;
      carGroup.rotation.y = Math.sin(t * 0.3) * 0.05;

      // Pulse ring + cable
      ringMat.emissiveIntensity = 1.4 + Math.sin(t * 2) * 0.6;
      cableMat.emissiveIntensity = 1 + Math.sin(t * 3) * 0.5;

      // Animate particles
      const arr = partGeo.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        arr[i * 3 + 1] += dt * 0.25;
        if (arr[i * 3 + 1] > 4.5) arr[i * 3 + 1] = 0;
      }
      partGeo.attributes.position.needsUpdate = true;

      // Camera mouse parallax
      const { x: mx, y: my } = mouseRef.current;
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, mx * 0.7, 0.04);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, 1.1 + my * 0.3, 0.04);
      camera.lookAt(0, 0.4, 0);

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      container.removeEventListener("mousemove", onMove);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      // Dispose geometries/materials
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose?.();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose?.());
          else obj.material.dispose?.();
        }
      });
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0" />;
}
