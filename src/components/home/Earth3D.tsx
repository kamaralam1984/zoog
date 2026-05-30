"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, Stars } from "@react-three/drei";
import * as THREE from "three";

/* ── Realistic Earth textures via canvas ── */
function buildEarthTexture() {
  const W = 2048, H = 1024;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d")!;

  /* Deep ocean gradient */
  const ocean = ctx.createLinearGradient(0, 0, 0, H);
  ocean.addColorStop(0,   "#061a38");
  ocean.addColorStop(0.3, "#0a2e5c");
  ocean.addColorStop(0.6, "#0d3d6e");
  ocean.addColorStop(1,   "#061a38");
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, W, H);

  /* Ocean texture — subtle wave shimmer */
  for (let i = 0; i < 6000; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.025})`;
    ctx.fillRect(x, y, Math.random() * 3 + 1, 1);
  }

  const land = (col: string) => { ctx.fillStyle = col; };

  /* Helper: filled poly */
  const poly = (pts: [number,number][], col: string) => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    pts.slice(1).forEach(([x,y]) => ctx.lineTo(x,y));
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
  };

  /* ── Eurasia ── */
  // Europe
  poly([[980,160],[1120,145],[1140,200],[1080,240],[1020,230],[960,200]], "#3a7a42");
  // Scandinavia
  poly([[1020,120],[1080,105],[1090,160],[1040,170],[1010,150]], "#2e6838");
  // Iberia
  poly([[940,195],[990,185],[995,230],[955,240],[930,215]], "#4a8848");
  // UK
  poly([[960,150],[990,140],[985,175],[960,178]], "#3a7040");
  // Asia main
  poly([[1100,140],[1700,100],[1780,180],[1720,260],[1600,280],[1400,300],[1200,280],[1080,240],[1100,180]], "#3d7a44");
  // Middle East / Arabia
  poly([[1140,235],[1260,220],[1300,290],[1240,330],[1170,300],[1140,265]], "#c9a84c");
  // India
  poly([[1240,270],[1320,265],[1330,360],[1280,400],[1240,390],[1210,330]], "#4f8a50");
  // SE Asia peninsula
  poly([[1420,300],[1480,290],[1490,360],[1440,370],[1410,340]], "#45823c");
  // Japan
  poly([[1630,195],[1660,180],[1680,220],[1650,240],[1620,225]], "#3a7040");
  // Russia/Siberia
  poly([[1060,85],[1780,60],[1800,140],[1700,100],[1100,140],[1060,120]], "#2e6038");

  /* ── Africa ── */
  poly([[1010,240],[1120,230],[1150,280],[1100,380],[1040,450],[990,460],[950,380],[960,300],[990,250]], "#5a8a38");

  /* ── North America ── */
  poly([[300,110],[520,90],[560,150],[530,220],[480,270],[420,300],[350,290],[280,240],[260,180]], "#3d7840");
  // Alaska
  poly([[200,100],[290,85],[300,130],[240,140],[195,120]], "#3a7040");
  // Greenland
  poly([[700,80],[820,60],[840,130],[780,160],[700,140],[670,110]], "#d0e8e0");
  // Florida/SE
  poly([[450,250],[490,240],[500,280],[465,290],[445,270]], "#4a8540");

  /* ── Central & South America ── */
  poly([[380,290],[470,300],[490,360],[460,430],[400,500],[350,520],[310,470],[320,400],[350,340]], "#3a7a38");

  /* ── Australia ── */
  poly([[1520,390],[1660,370],[1700,420],[1680,470],[1600,490],[1530,460],[1505,420]], "#c8a855");
  poly([[1670,390],[1720,380],[1730,420],[1690,430],[1660,410]], "#c0a050");

  /* ── Antarctica ── */
  ctx.fillStyle = "#deeef8";
  ctx.fillRect(0, H - 55, W, 55);
  // jagged edge
  for (let x = 0; x < W; x += 18) {
    const h = 30 + Math.random() * 28;
    ctx.fillRect(x, H - 55 - h * 0.3, 18, h * 0.3 + 5);
  }

  /* ── Ice cap (Arctic) ── */
  const arctic = ctx.createLinearGradient(0, 0, 0, 55);
  arctic.addColorStop(0, "#e8f4ff");
  arctic.addColorStop(1, "rgba(220,240,255,0)");
  ctx.fillStyle = arctic;
  ctx.fillRect(0, 0, W, 55);

  /* ── City lights (golden dots, right half — night side) ── */
  const cityGroups: [number,number,number][] = [
    // Europe
    [1050,185,8],[1070,192,6],[1030,178,5],[1090,205,5],
    // India
    [1265,300,7],[1285,310,5],[1270,330,5],[1255,285,4],
    // China/Japan
    [1490,210,8],[1510,205,6],[1540,215,5],[1630,200,6],[1650,195,5],
    // SE Asia
    [1450,310,4],[1480,320,4],
    // East Africa
    [1060,320,4],[1080,340,3],
    // Mid East
    [1170,270,4],[1200,265,5],
    // US east coast
    [465,215,7],[480,205,5],[450,225,4],
    // US west coast
    [310,220,5],[320,215,4],
  ];
  cityGroups.forEach(([x, y, r]) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.5);
    g.addColorStop(0, "rgba(255,215,80,0.95)");
    g.addColorStop(0.5, "rgba(255,180,50,0.4)");
    g.addColorStop(1, "rgba(255,150,30,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r * 2.5, 0, Math.PI * 2); ctx.fill();
  });

  /* Night overlay — right portion fades to dark */
  const night = ctx.createLinearGradient(W * 0.45, 0, W, 0);
  night.addColorStop(0, "rgba(0,0,0,0)");
  night.addColorStop(0.5, "rgba(0,5,20,0.55)");
  night.addColorStop(1, "rgba(0,5,30,0.88)");
  ctx.fillStyle = night;
  ctx.fillRect(0, 0, W, H);

  return new THREE.CanvasTexture(c);
}

function buildCloudsTexture() {
  const W = 1024, H = 512;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d")!;
  ctx.clearRect(0, 0, W, H);
  const clouds: [number,number,number,number][] = [
    [120,80,90,28],[280,65,110,32],[440,95,85,26],[620,75,100,30],[800,85,95,29],[950,100,80,25],
    [70,180,80,24],[230,200,95,30],[400,185,85,26],[570,205,100,31],[750,195,88,27],[920,185,95,29],
    [160,290,90,28],[330,275,110,33],[510,295,85,27],[690,280,100,31],[870,295,88,28],[1000,285,80,25],
    [50,370,75,23],[200,390,100,30],[380,365,88,27],[560,380,95,29],[740,370,85,26],[910,385,95,29],
  ];
  clouds.forEach(([x, y, rx, ry]) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, Math.max(rx, ry));
    g.addColorStop(0, "rgba(255,255,255,0.82)");
    g.addColorStop(0.5, "rgba(245,248,255,0.4)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  });
  return new THREE.CanvasTexture(c);
}

function EarthMesh() {
  const earthRef  = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);

  const earthTex  = useMemo(buildEarthTexture, []);
  const cloudsTex = useMemo(buildCloudsTexture, []);

  useFrame((_, d) => {
    if (earthRef.current)  earthRef.current.rotation.y  += d * 0.055;
    if (cloudsRef.current) cloudsRef.current.rotation.y += d * 0.062;
  });

  return (
    <group>
      {/* Atmosphere — wide outer glow (back-face) */}
      <Sphere args={[1.08, 64, 64]}>
        <meshPhongMaterial color="#4fc3f7" transparent opacity={0.07} side={THREE.BackSide} depthWrite={false}/>
      </Sphere>
      {/* Atmosphere inner rim */}
      <Sphere args={[1.04, 64, 64]}>
        <meshPhongMaterial color="#1a88ff" transparent opacity={0.04} side={THREE.BackSide} depthWrite={false}/>
      </Sphere>

      {/* Earth surface */}
      <Sphere ref={earthRef} args={[1, 64, 64]}>
        <meshPhongMaterial
          map={earthTex}
          shininess={22}
          specular={new THREE.Color(0x1a3f7a)}
        />
      </Sphere>

      {/* Clouds */}
      <Sphere ref={cloudsRef} args={[1.012, 64, 64]}>
        <meshPhongMaterial map={cloudsTex} transparent opacity={0.6} depthWrite={false}/>
      </Sphere>
    </group>
  );
}

export default function Earth3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0.3, 2.8], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Stars radius={100} depth={60} count={4000} factor={3} saturation={0.2} fade speed={0.4}/>

        {/* Sun from upper-left */}
        <ambientLight intensity={0.12} />
        <directionalLight position={[-5, 3, 4]}  intensity={2.4} color="#fff5e0"/>
        <directionalLight position={[4, -2, -4]} intensity={0.06} color="#1a3a8a"/>
        <pointLight       position={[0, 0, 6]}   intensity={0.15} color="#d0e8ff"/>

        <EarthMesh/>
      </Canvas>
    </div>
  );
}
