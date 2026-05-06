import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Cinematic abstract EV energy hero scene (no car).
 * - Hero centerpiece: a vertical "charging tower" silhouette
 *   wrapped in 3 rotating neon torus rings + an energy core
 * - Floating particles
 * - Layered neon grid floor + reflection
 * - Subtle camera parallax on mouse move
 */
export default function HeroCanvas() {
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const w = () => container.clientWidth;
    const h = () => container.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setSize(w(), h());
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x050505, 8, 22);

    const camera = new THREE.PerspectiveCamera(38, w() / h(), 0.1, 100);
    camera.position.set(0, 1.4, 7);
    camera.lookAt(0, 0.6, 0);

    // Lights — warmer + neon
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.8);
    keyLight.position.set(4, 6, 4);
    scene.add(keyLight);
    const greenLight = new THREE.PointLight(0x00ff66, 4, 10);
    greenLight.position.set(0, 1.2, 1.5);
    scene.add(greenLight);
    const blueRim = new THREE.DirectionalLight(0x66ccff, 0.35);
    blueRim.position.set(-3, 2, -3);
    scene.add(blueRim);

    // ======= Floor with neon grid =======
    const floorGeo = new THREE.PlaneGeometry(60, 60);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x050505,
      metalness: 0.85,
      roughness: 0.55,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.2;
    scene.add(floor);

    // Grid lines
    const gridSize = 40;
    const div = 40;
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
    const gridMat = new THREE.LineBasicMaterial({
      color: 0x00ff66,
      transparent: true,
      opacity: 0.22,
    });
    const grid = new THREE.LineSegments(gridGeo, gridMat);
    grid.position.y = -1.198;
    scene.add(grid);

    // ======= Center energy core =======
    const coreGroup = new THREE.Group();
    coreGroup.position.set(1.6, 0.6, 0);

    // Inner glow sphere
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0x00ff66, transparent: true, opacity: 0.95 })
    );
    coreGroup.add(core);

    // Outer halo (additive)
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(0.55, 32, 32),
      new THREE.MeshBasicMaterial({
        color: 0x00ff66,
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    coreGroup.add(halo);

    // Outer wire shell
    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.85, 1),
      new THREE.MeshBasicMaterial({
        color: 0x00ff66,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      })
    );
    coreGroup.add(shell);

    scene.add(coreGroup);

    // ======= Three rotating neon torus rings =======
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x00ff66,
      emissive: 0x00ff66,
      emissiveIntensity: 1.6,
      metalness: 0.4,
      roughness: 0.2,
      toneMapped: false,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.025, 18, 96), ringMat1);
    ring1.position.copy(coreGroup.position);
    scene.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.018, 18, 96), ringMat1.clone());
    ring2.position.copy(coreGroup.position);
    ring2.material.emissiveIntensity = 1.2;
    ring2.material.opacity = 0.85;
    ring2.material.transparent = true;
    scene.add(ring2);

    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.014, 18, 96), ringMat1.clone());
    ring3.position.copy(coreGroup.position);
    ring3.material.emissiveIntensity = 0.8;
    ring3.material.opacity = 0.55;
    ring3.material.transparent = true;
    ring3.material.color = new THREE.Color(0x66ccff);
    ring3.material.emissive = new THREE.Color(0x66ccff);
    scene.add(ring3);

    // ======= Floating energy bars =======
    const barsGroup = new THREE.Group();
    const barCount = 18;
    for (let i = 0; i < barCount; i++) {
      const angle = (i / barCount) * Math.PI * 2;
      const r = 3.4 + Math.random() * 0.6;
      const height = 0.3 + Math.random() * 0.7;
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.035, height, 0.035),
        new THREE.MeshStandardMaterial({
          color: 0x00ff66,
          emissive: 0x00ff66,
          emissiveIntensity: 0.7,
          toneMapped: false,
          transparent: true,
          opacity: 0.45,
        })
      );
      bar.position.set(Math.cos(angle) * r, -0.6, Math.sin(angle) * r);
      bar.userData.baseHeight = height;
      bar.userData.phase = Math.random() * Math.PI * 2;
      barsGroup.add(bar);
    }
    barsGroup.position.x = 1.6;
    scene.add(barsGroup);
    const particleCount = 140;
    const partArr = new Float32Array(particleCount * 3);
    const partVel = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      partArr[i * 3] = (Math.random() - 0.5) * 14;
      partArr[i * 3 + 1] = Math.random() * 5 - 1;
      partArr[i * 3 + 2] = (Math.random() - 0.5) * 8;
      partVel[i] = 0.08 + Math.random() * 0.25;
    }
    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute("position", new THREE.Float32BufferAttribute(partArr, 3));
    const particles = new THREE.Points(
      partGeo,
      new THREE.PointsMaterial({
        color: 0x00ff66,
        size: 0.045,
        transparent: true,
        opacity: 0.9,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(particles);

    // ======= Vertical energy beam (subtle) =======
    const beamGeo = new THREE.CylinderGeometry(0.04, 0.04, 5, 16, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x00ff66,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.set(1.6, 0.6, 0);
    scene.add(beam);

    // Mouse parallax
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

    // Animate
    const clock = new THREE.Clock();
    let raf;
    const animate = () => {
      const t = clock.getElapsedTime();
      const dt = clock.getDelta();

      // Rings rotate on different axes
      ring1.rotation.x = t * 0.6;
      ring1.rotation.y = t * 0.4;

      ring2.rotation.y = t * 0.3;
      ring2.rotation.z = t * 0.5;

      ring3.rotation.x = -t * 0.25;
      ring3.rotation.z = t * 0.15;

      // Core pulse
      const pulse = 1 + Math.sin(t * 2) * 0.12;
      core.scale.setScalar(pulse);
      halo.scale.setScalar(1 + Math.sin(t * 2) * 0.18);
      shell.rotation.x += dt * 0.15;
      shell.rotation.y += dt * 0.2;

      // Energy bars - animate height
      barsGroup.rotation.y += dt * 0.08;
      barsGroup.children.forEach((b, i) => {
        const newHeight = b.userData.baseHeight * (0.6 + 0.4 * Math.abs(Math.sin(t * 2 + b.userData.phase)));
        b.scale.y = newHeight / b.userData.baseHeight;
      });

      // Particles flow up
      const arr = partGeo.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        arr[i * 3 + 1] += dt * partVel[i];
        if (arr[i * 3 + 1] > 4.2) {
          arr[i * 3 + 1] = -1.2;
          arr[i * 3] = (Math.random() - 0.5) * 14;
          arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
        }
      }
      partGeo.attributes.position.needsUpdate = true;

      // Beam shimmer
      beamMat.opacity = 0.12 + Math.abs(Math.sin(t * 3)) * 0.18;

      // Subtle camera parallax
      const { x: mx, y: my } = mouseRef.current;
      camera.position.x += (mx * 0.5 - camera.position.x) * 0.04;
      camera.position.y += (1.4 + my * 0.25 - camera.position.y) * 0.04;
      camera.lookAt(1.0, 0.6, 0);

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      container.removeEventListener("mousemove", onMove);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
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
