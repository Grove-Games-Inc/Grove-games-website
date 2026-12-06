"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  createBanyanFoliageTexture,
  createBicycleTexture,
  createChaiStallTexture,
  createGrassTerrainTexture,
  createGroveBannerTexture,
  createIndianFacadeTexture,
  createRangoliTexture,
  createStoneRoadTexture,
  createTerracottaRoofTexture,
  createWaterTexture,
} from "@/lib/world/pixelTextures";
import { createWorldCurve } from "@/lib/world/worldRoute";

interface SpatialWorldCanvasProps {
  /** Normalized progress (0.0 to 1.0) driven by scroll */
  progressRef: React.MutableRefObject<number>;
  onWebGLUnsupported: () => void;
}

/**
 * Continuous 3D/2.5D Three.js spatial environment along a CatmullRomCurve3 spline.
 * Uses crisp nearest-neighbor pixel-art textures, real terrain/road ribbon geometry,
 * flanking Indian buildings, descending stone stairs, riverfront ghats, uphill
 * workshop & rope swing, evening courtyard rangoli, and Grove treehouse studio.
 */
export function SpatialWorldCanvas({
  progressRef,
  onWebGLUnsupported,
}: SpatialWorldCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false, // Keep crisp pixel-art edges
        powerPreference: "high-performance",
      });
    } catch {
      onWebGLUnsupported();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const skyDay = new THREE.Color("#0A2C36");
    const skyEvening = new THREE.Color("#05141C");
    scene.background = skyDay.clone();
    scene.fog = new THREE.FogExp2("#09242C", 0.018);

    const camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      220,
    );

    // Lighting — directional sun + warm ambient + evening shift
    const ambient = new THREE.AmbientLight("#88B4B8", 0.95);
    scene.add(ambient);

    const sunLight = new THREE.DirectionalLight("#FFD28A", 1.55);
    sunLight.position.set(-25, 30, 15);
    scene.add(sunLight);

    // Textures
    const roadTex = createStoneRoadTexture(1, 32);
    const grassTex = createGrassTerrainTexture(28, 28);
    const roofTex = createTerracottaRoofTexture();
    const chaiTex = createChaiStallTexture();
    const foliageTex = createBanyanFoliageTexture();
    const bikeTex = createBicycleTexture();
    const waterTex = createWaterTexture(12, 12);
    const rangoliTex = createRangoliTexture();
    const bannerTex = createGroveBannerTexture();

    const facadeA = createIndianFacadeTexture("#C78E6B", "#6E3D2E", true);
    const facadeB = createIndianFacadeTexture("#D4B896", "#465A55", true);
    const facadeC = createIndianFacadeTexture("#8FA39B", "#523326", false);

    // Base terrain ground plane
    const groundMat = new THREE.MeshLambertMaterial({ map: grassTex });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 260), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -2.2, -65);
    scene.add(ground);

    // Continuous Road Ribbon built directly along the CatmullRomCurve3 spline
    const curve = createWorldCurve();
    const roadSegments = 160;
    const roadWidth = 4.6;
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i <= roadSegments; i++) {
      const t = i / roadSegments;
      const pt = curve.getPointAt(t);
      const tan = curve.getTangentAt(t);
      const side = new THREE.Vector3().crossVectors(tan, up).normalize();
      const left = pt.clone().addScaledVector(side, -roadWidth / 2);
      const right = pt.clone().addScaledVector(side, roadWidth / 2);

      // Keep road surface slightly below eye-level curve (eye height = 1.65m)
      positions.push(left.x, left.y - 1.65, left.z);
      positions.push(right.x, right.y - 1.65, right.z);
      uvs.push(0, t * 28, 1, t * 28);

      if (i < roadSegments) {
        const base = i * 2;
        indices.push(base, base + 1, base + 2);
        indices.push(base + 1, base + 3, base + 2);
      }
    }

    const roadGeo = new THREE.BufferGeometry();
    roadGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3),
    );
    roadGeo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    roadGeo.setIndex(indices);
    roadGeo.computeVertexNormals();

    const roadMat = new THREE.MeshLambertMaterial({
      map: roadTex,
      side: THREE.DoubleSide,
    });
    const roadMesh = new THREE.Mesh(roadGeo, roadMat);
    scene.add(roadMesh);

    // Helper: Build a textured Indian house/building with terracotta roof
    const addIndianBuilding = (
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      rotY: number,
      facadeTex: THREE.Texture,
    ) => {
      const group = new THREE.Group();
      const bodyMat = new THREE.MeshLambertMaterial({ map: facadeTex });
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bodyMat);
      body.position.y = h / 2;
      group.add(body);

      const roofMat = new THREE.MeshLambertMaterial({ map: roofTex });
      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.4, 0.35, d + 0.4),
        roofMat,
      );
      roof.position.y = h + 0.17;
      group.add(roof);

      // Rooftop water tank on select houses
      const tank = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.45, 0.9, 8),
        new THREE.MeshLambertMaterial({ color: "#1F2B2E" }),
      );
      tank.position.set(w * 0.22, h + 0.78, 0);
      group.add(tank);

      group.position.set(x, y, z);
      group.rotation.y = rotY;
      scene.add(group);
      return group;
    };

    // Helper: Add a banyan tree with trunk + pixel foliage sprites
    const addBanyanTree = (x: number, y: number, z: number, scale = 1) => {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45 * scale, 0.9 * scale, 5.2 * scale, 7),
        new THREE.MeshLambertMaterial({ color: "#4A3222" }),
      );
      trunk.position.y = 2.6 * scale;
      tree.add(trunk);

      const spriteMat = new THREE.SpriteMaterial({
        map: foliageTex,
        transparent: true,
      });
      const canopyOffsets: [number, number, number, number][] = [
        [0, 5.4, 0, 7.5],
        [-2.2, 4.7, 0.8, 5.5],
        [2.3, 4.9, -0.6, 5.8],
        [0.4, 6.2, -1.1, 5.2],
      ];
      for (const [cx, cy, cz, s] of canopyOffsets) {
        const sp = new THREE.Sprite(spriteMat);
        sp.position.set(cx * scale, cy * scale, cz * scale);
        sp.scale.set(s * scale, s * 0.82 * scale, 1);
        tree.add(sp);
      }

      tree.position.set(x, y, z);
      scene.add(tree);
      return tree;
    };

    // --- CHAPTER 01: Arrival low compound walls & hills ---
    const wallMat = new THREE.MeshLambertMaterial({ color: "#545E58" });
    for (const side of [-3.4, 3.4]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.9, 18), wallMat);
      wall.position.set(side, 0.9, 10);
      scene.add(wall);
    }

    // --- CHAPTER 02: Neighbourhood Street (40m lived-in Indian street) ---
    addIndianBuilding(-4.8, 0.1, -6, 4.2, 5.4, 4.8, 0.1, facadeA);
    addIndianBuilding(5.2, 0.1, -9, 4.4, 5.0, 4.6, -0.15, facadeB);
    addIndianBuilding(-4.5, 0.05, -16, 4.6, 6.0, 5.2, 0.08, facadeC);
    addIndianBuilding(6.2, 0.05, -22, 4.5, 5.2, 4.8, -0.25, facadeA);
    addIndianBuilding(10.5, 0.0, -32, 4.8, 5.5, 5.0, -0.45, facadeB);

    // ChaiRush Roadside Stall on left side of street
    const chaiStall = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 2.8, 2.2),
      new THREE.MeshLambertMaterial({ map: chaiTex }),
    );
    chaiStall.position.set(-2.2, 1.4, -12.5);
    chaiStall.rotation.y = 0.45;
    scene.add(chaiStall);

    const chaiLight = new THREE.PointLight("#FFB547", 4.5, 11);
    chaiLight.position.set(-1.6, 2.4, -11.8);
    scene.add(chaiLight);

    // Rising steam puffs above chai stall
    const steamPuffs: THREE.Mesh[] = [];
    const steamMat = new THREE.MeshBasicMaterial({
      color: "#F5E6CF",
      transparent: true,
      opacity: 0.35,
    });
    for (let i = 0; i < 4; i++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 6), steamMat);
      puff.position.set(-1.9, 2.6 + i * 0.45, -12.2);
      scene.add(puff);
      steamPuffs.push(puff);
    }

    // Delivery Bicycle sprite propped near the chai stall / turn
    const bikeSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: bikeTex, transparent: true }),
    );
    bikeSprite.position.set(4.1, 0.85, -16.5);
    bikeSprite.scale.set(2.1, 1.5, 1);
    scene.add(bikeSprite);

    // Street Banyan tree right at the gentle turn
    addBanyanTree(10.8, 0.0, -28, 1.15);

    // --- CHAPTER 03: Descending Stone Stairs & River Ghats ---
    for (let s = 0; s < 14; s++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(5.4, 0.3, 1.1),
        new THREE.MeshLambertMaterial({ color: s % 2 === 0 ? "#6C6559" : "#5B554B" }),
      );
      step.position.set(8.2 - s * 0.16, -0.3 - s * 0.2, -45 - s * 1.15);
      step.rotation.y = 0.18;
      scene.add(step);
    }

    // River Water Plane (positioned above base terrain plane at y=-2.02 so it is never occluded)
    const river = new THREE.Mesh(
      new THREE.PlaneGeometry(55, 36),
      new THREE.MeshLambertMaterial({ map: waterTex }),
    );
    river.rotation.x = -Math.PI / 2;
    river.position.set(5, -2.02, -66);
    scene.add(river);

    // Small Wooden Boat gently bobbing on the river
    const boat = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.45, 3.4),
      new THREE.MeshLambertMaterial({ color: "#6E4226" }),
    );
    boat.position.set(8.5, -1.82, -64);
    boat.rotation.y = 0.35;
    scene.add(boat);

    // --- CHAPTER 04: Uphill Workshop & Banyan Rope Swing ---
    addIndianBuilding(-10.5, 0.5, -94, 4.4, 3.6, 4.2, 0.5, facadeC);
    // Rotating Workshop Fan
    const fanGroup = new THREE.Group();
    const bladeMat = new THREE.MeshLambertMaterial({ color: "#D99A39" });
    for (let b = 0; b < 4; b++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.6, 0.08), bladeMat);
      blade.rotation.z = (b * Math.PI) / 2;
      fanGroup.add(blade);
    }
    fanGroup.position.set(-8.2, 2.8, -93.2);
    fanGroup.rotation.y = 0.5;
    scene.add(fanGroup);

    // Playground Banyan Tree + Attached Swinging Rope Swing
    addBanyanTree(-1.8, 0.8, -98, 1.3);
    const swingPivot = new THREE.Group();
    swingPivot.position.set(-2.5, 5.2, -96.5);
    const ropeMat = new THREE.MeshBasicMaterial({ color: "#CBB68E" });
    const ropeL = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.2, 5), ropeMat);
    ropeL.position.set(-0.35, -1.6, 0);
    const ropeR = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.2, 5), ropeMat);
    ropeR.position.set(0.35, -1.6, 0);
    const seat = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.1, 0.35),
      new THREE.MeshLambertMaterial({ color: "#6E4226" }),
    );
    seat.position.set(0, -3.2, 0);
    swingPivot.add(ropeL, ropeR, seat);
    scene.add(swingPivot);

    // --- CHAPTER 05: Evening Festival Courtyard & Symmetrical Rangoli ---
    addIndianBuilding(-9.0, 1.5, -114, 4.2, 4.8, 4.5, 0.4, facadeA);
    addIndianBuilding(2.2, 1.5, -115, 4.2, 4.8, 4.5, -0.4, facadeB);
    const rangoliMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 4.6),
      new THREE.MeshBasicMaterial({ map: rangoliTex, transparent: true }),
    );
    rangoliMesh.rotation.x = -Math.PI / 2;
    rangoliMesh.position.set(-3.4, 1.62, -114.5);
    scene.add(rangoliMesh);

    const festivalLight = new THREE.PointLight("#FFB547", 6.5, 16);
    festivalLight.position.set(-3.4, 4.5, -114.5);
    scene.add(festivalLight);

    // --- CHAPTER 06: Grove Studio Treehouse Destination ---
    addBanyanTree(5.5, 3.2, -148, 1.65);
    addIndianBuilding(4.8, 6.2, -148.5, 5.2, 3.6, 4.2, -0.15, facadeA);
    const studioLight = new THREE.PointLight("#FFB547", 8, 18);
    studioLight.position.set(4.5, 8.0, -146);
    scene.add(studioLight);

    // Grove Games Banner hanging from treehouse branch
    const banner = new THREE.Mesh(
      new THREE.PlaneGeometry(1.4, 2.2),
      new THREE.MeshBasicMaterial({
        map: bannerTex,
        transparent: true,
        side: THREE.DoubleSide,
      }),
    );
    banner.position.set(1.8, 7.2, -145.5);
    scene.add(banner);

    // Animation loop — smooth scroll camera + ambient motion (pauses when hidden)
    let currentT = progressRef.current;
    let pointerX = 0;
    let pointerY = 0;
    let rafId: number | null = null;
    const clock = new THREE.Clock();

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 0.45;
      pointerY = (e.clientY / window.innerHeight - 0.5) * -0.25;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const animate = () => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      const elapsed = clock.getElapsedTime();
      const targetT = Math.min(0.995, Math.max(0.001, progressRef.current));
      currentT += (targetT - currentT) * 0.08;

      const pos = curve.getPointAt(currentT);
      const lookT = Math.min(0.999, currentT + 0.035);
      const lookAtPos = curve.getPointAt(lookT);

      camera.position.set(pos.x + pointerX * 0.4, pos.y + pointerY * 0.3, pos.z);
      camera.lookAt(
        lookAtPos.x + pointerX * 0.8,
        lookAtPos.y + pointerY * 0.4 - 0.15,
        lookAtPos.z,
      );

      // Gradual daylight -> warm evening transition as visitor enters Chapter 05
      const eveningMix = Math.min(1, Math.max(0, (currentT - 0.65) / 0.25));
      (scene.background as THREE.Color).lerpColors(skyDay, skyEvening, eveningMix);
      ambient.intensity = 0.95 - eveningMix * 0.35;
      sunLight.intensity = 1.55 - eveningMix * 0.85;

      // Restrained environmental animations
      fanGroup.rotation.z = elapsed * 2.2;
      swingPivot.rotation.x = Math.sin(elapsed * 1.6) * 0.22;
      boat.position.y = -1.82 + Math.sin(elapsed * 1.4) * 0.05;
      boat.position.x = 8.5 + Math.sin(elapsed * 0.35) * 0.8;
      banner.rotation.y = Math.sin(elapsed * 1.3) * 0.08;
      chaiLight.intensity = 4.2 + Math.sin(elapsed * 7.5) * 0.35;
      waterTex.offset.x = elapsed * 0.03;

      steamPuffs.forEach((puff, idx) => {
        const cycle = (elapsed * 0.45 + idx * 0.25) % 1;
        puff.position.y = 2.5 + cycle * 1.6;
        puff.scale.setScalar(0.7 + cycle * 0.8);
      });

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    const onVisibility = () => {
      if (!document.hidden && rafId === null) {
        clock.getDelta();
        rafId = window.requestAnimationFrame(animate);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onWebGLUnsupported, progressRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    />
  );
}
