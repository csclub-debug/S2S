"use client";

import React, { useRef, useEffect } from "react";
import * as THREE from "three";

interface CelestialSphereProps {
  hue?: number;
  speed?: number;
  zoom?: number;
  particleSize?: number;
  className?: string;
}

export const CelestialSphere: React.FC<CelestialSphereProps> = ({
  hue = 210,
  speed = 0.4,
  zoom = 1.2,
  particleSize = 4.0,
  className = "",
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // ✅ Typed variables
    const scene: THREE.Scene = new THREE.Scene();
    const camera: THREE.PerspectiveCamera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    const renderer: THREE.WebGLRenderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current.appendChild(renderer.domElement);

    // ✅ Create particles
    const particleCount = 1000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 10;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: new THREE.Color(`hsl(${hue}, 100%, 70%)`),
      size: particleSize,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    camera.position.z = zoom * 5;

    // ✅ Animation loop (typed)
    const animate = () => {
      requestAnimationFrame(animate);
      points.rotation.x += 0.001 * speed;
      points.rotation.y += 0.002 * speed;
      renderer.render(scene, camera);
    };

    animate();

    // ✅ Handle resize (typed)
    const handleResize = () => {
      if (!mountRef.current) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (mountRef.current?.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [hue, speed, zoom, particleSize]);

  return <div ref={mountRef} className={className} />;
};

export default CelestialSphere;
