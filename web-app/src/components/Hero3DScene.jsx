import { useEffect, useRef } from 'react';

const PHI = (1 + Math.sqrt(5)) / 2;

function createIcosahedron(radius) {
  const raw = [
    [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
    [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
    [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
  ];
  const vertices = raw.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return { x: (x / len) * radius, y: (y / len) * radius, z: (z / len) * radius };
  });

  const edges = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const d = Math.hypot(
        vertices[i].x - vertices[j].x,
        vertices[i].y - vertices[j].y,
        vertices[i].z - vertices[j].z
      );
      if (d < radius * 1.15) {
        edges.push([i, j]);
      }
    }
  }
  return { vertices, edges };
}

function rotatePoint(p, rx, ry) {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

const NODE_COLORS = ['#4cd7f6', '#ddb7ff', '#4edea3'];

export const Hero3DScene = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const outer = createIcosahedron(112);
    const inner = createIcosahedron(56);

    const orbitNodes = Array.from({ length: 18 }, (_, i) => {
      const angle = (i / 18) * Math.PI * 2;
      const tilt = ((i % 3) - 1) * 0.45;
      const r = 148 + (i % 3) * 14;
      return {
        angle,
        speed: 0.0022 + (i % 3) * 0.0008,
        tilt,
        r,
        color: NODE_COLORS[i % 3],
      };
    });

    // Signal packets flowing along outer 3D edges
    const pulses = Array.from({ length: 10 }, (_, i) => ({
      edgeIdx: (i * 3) % outer.edges.length,
      progress: (i * 0.17) % 1,
      speed: 0.007 + (i % 3) * 0.0025,
      color: NODE_COLORS[i % 3],
    }));

    let width = 360;
    let height = 320;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width || 360;
      height = rect.height || 320;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetMouseX = Math.max(-1, Math.min(1, nx));
      targetMouseY = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    let rafId = 0;
    let t = 0;

    const project = (pt, cx, cy) => {
      const fov = 420;
      const scale = fov / (fov + pt.z + 180);
      return {
        x: cx + pt.x * scale,
        y: cy + pt.y * scale,
        z: pt.z,
        scale,
      };
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;

      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      const rx = t * 0.004 + mouseY * 0.45;
      const ry = t * 0.0065 + mouseX * 0.55;

      // Soft ambient glow behind the 3D lattice
      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 165);
      grad.addColorStop(0, 'rgba(168, 85, 247, 0.20)');
      grad.addColorStop(0.5, 'rgba(76, 215, 246, 0.09)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Dual subtle 3D orbital rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(mouseX * 0.2 - 0.25 + Math.sin(t * 0.005) * 0.08);
      ctx.scale(1, 0.36);
      ctx.beginPath();
      ctx.arc(0, 0, 152, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(76, 215, 246, 0.18)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-mouseY * 0.18 + 0.55 - Math.cos(t * 0.004) * 0.08);
      ctx.scale(1, 0.32);
      ctx.beginPath();
      ctx.arc(0, 0, 138, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(221, 183, 255, 0.15)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // Project outer & inner meshes
      const outerProj = outer.vertices.map((v) => project(rotatePoint(v, rx, ry), cx, cy));
      const innerProj = inner.vertices.map((v) => project(rotatePoint(v, -rx * 1.2, -ry * 1.1), cx, cy));

      // Draw outer edges
      for (let i = 0; i < outer.edges.length; i++) {
        const [a, b] = outer.edges[i];
        const p1 = outerProj[a];
        const p2 = outerProj[b];
        const depth = (p1.z + p2.z) / 2;
        const alpha = Math.max(0.08, Math.min(0.45, 0.28 - depth / 340));
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = i % 2 === 0
          ? `rgba(76, 215, 246, ${alpha})`
          : `rgba(221, 183, 255, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw inner core edges
      for (let i = 0; i < inner.edges.length; i++) {
        const [a, b] = inner.edges[i];
        const p1 = innerProj[a];
        const p2 = innerProj[b];
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = 'rgba(78, 222, 163, 0.28)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      // Collect depth-sorted nodes (outer vertices + orbiting data particles)
      const nodes = [];
      outerProj.forEach((p, idx) => {
        nodes.push({ ...p, r: 3.3 * p.scale, color: NODE_COLORS[idx % 3], glow: true });
      });

      orbitNodes.forEach((o) => {
        const ang = o.angle + t * o.speed;
        const rawPt = {
          x: Math.cos(ang) * o.r,
          y: Math.sin(ang) * o.r * Math.sin(o.tilt),
          z: Math.sin(ang) * o.r * Math.cos(o.tilt),
        };
        const p = project(rotatePoint(rawPt, mouseY * 0.25, mouseX * 0.25), cx, cy);
        nodes.push({ ...p, r: 2.1 * p.scale, color: o.color, glow: false });
      });

      // Draw animated 3D signal packets traveling along mesh edges
      for (const pulse of pulses) {
        if (!prefersReduced) {
          pulse.progress += pulse.speed;
          if (pulse.progress >= 1) {
            pulse.progress = 0;
            pulse.edgeIdx = (pulse.edgeIdx + 5) % outer.edges.length;
          }
        }
        const [a, b] = outer.edges[pulse.edgeIdx];
        const p1 = outerProj[a];
        const p2 = outerProj[b];
        const px = p1.x + (p2.x - p1.x) * pulse.progress;
        const py = p1.y + (p2.y - p1.y) * pulse.progress;
        const pz = p1.z + (p2.z - p1.z) * pulse.progress;
        const pScale = (p1.scale + p2.scale) / 2;
        nodes.push({ x: px, y: py, z: pz, scale: pScale, r: 2.6 * pScale, color: pulse.color, glow: true });
      }

      nodes.sort((a, b) => b.z - a.z);

      for (const n of nodes) {
        const alpha = Math.max(0.25, Math.min(1, 0.78 - n.z / 300));
        ctx.save();
        ctx.globalAlpha = alpha;
        if (n.glow) {
          ctx.shadowColor = n.color;
          ctx.shadowBlur = 10;
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReduced) {
        t += 1;
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div className="relative w-full h-[260px] sm:h-[310px] lg:h-[340px] flex items-center justify-center select-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D AI Architecture Lattice"
      />
      <div className="pointer-events-none absolute bottom-2 right-3 flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-slate-400/80 bg-slate-900/60 border border-white/10 px-2.5 py-1 rounded-full backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse"></span>
        <span>3D Node Graph · Interactive</span>
      </div>
    </div>
  );
};

export default Hero3DScene;
