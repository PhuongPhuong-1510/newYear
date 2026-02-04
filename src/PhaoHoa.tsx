import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

type Pt = { x: number; y: number };

class Particle {
  x: number;
  y: number;
  hue: number;
  velocityX: number;
  velocityY: number;
  isPrimary: boolean;
  canBloom: boolean;
  isWillow: boolean;
  alpha = 1;
  decay: number;
  age = 0;
  bloomTime: number;
  hasBloomed = false;
  trail: Array<[number, number]> = [];

  constructor(
    x: number,
    y: number,
    hue: number,
    vx: number,
    vy: number,
    isPrimary = false,
    canBloom = false,
    isWillow = false
  ) {
    this.x = x;
    this.y = y;
    this.hue = hue;
    this.velocityX = vx;
    this.velocityY = vy;
    this.isPrimary = isPrimary;
    this.canBloom = canBloom;
    this.isWillow = isWillow;
    this.decay = isWillow ? 0.005 : isPrimary ? 0.012 : 0.025;
    this.bloomTime = Math.random() * 30 + 40;
  }

  update(cfg: any, wind: number, isPaused: boolean, pushParticle: (p: Particle) => void, playExplosionSecondary: () => void) {
    if (isPaused) return this.alpha > 0;

    this.velocityX *= cfg.friction;
    this.velocityY *= cfg.friction;

    this.velocityY += this.isWillow ? 0.03 : cfg.gravity;
    this.velocityX += wind;

    this.x += this.velocityX;
    this.y += this.velocityY;

    this.alpha -= this.decay;
    this.age++;

    if (this.isWillow) {
      this.trail.push([this.x, this.y]);
      if (this.trail.length > 20) this.trail.shift();
    }

    if (this.isPrimary && this.canBloom && !this.hasBloomed && this.age > this.bloomTime) {
      this.hasBloomed = true;
      if (Math.random() > 0.9) playExplosionSecondary();

      for (let i = 0; i < cfg.secondaryParticleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 1;
        pushParticle(new Particle(this.x, this.y, this.hue + 30, Math.cos(angle) * speed, Math.sin(angle) * speed));
      }
      this.alpha = 0;
    }

    return this.alpha > 0;
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (this.alpha <= 0) return;

    ctx.save();

    // willow trail
    if (this.isWillow && this.trail.length > 1) {
      ctx.beginPath();
      ctx.moveTo(this.trail[0][0], this.trail[0][1]);
      for (let i = 1; i < this.trail.length; i++) ctx.lineTo(this.trail[i][0], this.trail[i][1]);
      ctx.strokeStyle = `hsla(${this.hue}, 100%, 70%, ${this.alpha * 0.5})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.isPrimary ? 2.5 : 1, 0, Math.PI * 2);

    const twinkle = Math.random() > 0.3 || !this.isPrimary ? this.alpha : this.alpha * 0.5;
    ctx.fillStyle = `hsla(${this.hue}, 100%, ${this.isPrimary ? "80%" : "65%"}, ${twinkle})`;

    if (this.isPrimary) {
      ctx.shadowBlur = 15;
      ctx.shadowColor = `hsl(${this.hue}, 100%, 50%)`;
    }
    ctx.fill();

    ctx.restore();
  }
}

class Firework {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  hue: number;
  isSpecial: boolean;
  speed: number;
  velocityX: number;
  velocityY: number;
  trail: Array<[number, number]> = [];

  constructor(
    startX: number,
    startY: number,
    targetX: number,
    targetY: number,
    hue: number,
    isSpecial: boolean,
    playLaunch: () => void
  ) {
    this.x = startX;
    this.y = startY;
    this.targetX = targetX;
    this.targetY = targetY;
    this.hue = hue;
    this.isSpecial = isSpecial;

    const angle = Math.atan2(targetY - startY, targetX - startX);
    const distance = Math.hypot(targetX - startX, targetY - startY);
    this.speed = distance / 45;

    this.velocityX = Math.cos(angle) * this.speed;
    this.velocityY = Math.sin(angle) * this.speed;

    playLaunch();
  }

  update(isPaused: boolean, explode: (fw: Firework) => void) {
    if (isPaused) return true;

    this.trail.push([this.x, this.y]);
    if (this.trail.length > 15) this.trail.shift();

    this.x += this.velocityX;
    this.y += this.velocityY;

    if (Math.hypot(this.targetX - this.x, this.targetY - this.y) < 10) {
      explode(this);
      return false;
    }
    return true;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.beginPath();

    if (this.trail.length > 1) {
      ctx.moveTo(this.trail[0][0], this.trail[0][1]);
      for (let i = 1; i < this.trail.length; i++) ctx.lineTo(this.trail[i][0], this.trail[i][1]);
    }

    ctx.strokeStyle = `hsl(${this.hue}, 100%, 70%)`;
    ctx.lineWidth = this.isSpecial ? 6 : 2;
    ctx.stroke();

    ctx.restore();
  }
}

function getTextPoints(text: string, fontSize: number, width: number, height: number): Pt[] {
  const tempCanvas = document.createElement("canvas");
  const tempCtx = tempCanvas.getContext("2d")!;
  tempCanvas.width = width;
  tempCanvas.height = height;

  tempCtx.fillStyle = "white";
  tempCtx.font = `bold ${fontSize}px Arial`;
  tempCtx.textAlign = "center";
  tempCtx.textBaseline = "middle";
  tempCtx.fillText(text, width / 2, height / 2);

  const imageData = tempCtx.getImageData(0, 0, width, height).data;
  const points: Pt[] = [];
  const step = 6;

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      if (imageData[(y * width + x) * 4 + 3] > 128) points.push({ x, y });
    }
  }
  return points;
}

function getGreetingPoints(text: string, cx: number, cy: number, fontSize: number, width: number, height: number): Pt[] {
  const tempCanvas = document.createElement("canvas");
  const tempCtx = tempCanvas.getContext("2d")!;
  tempCanvas.width = width;
  tempCanvas.height = height;

  tempCtx.fillStyle = "white";
  tempCtx.font = `bold ${fontSize}px Arial`;
  tempCtx.textAlign = "center";
  tempCtx.textBaseline = "middle";
  tempCtx.fillText(text, cx, cy);

  const imageData = tempCtx.getImageData(0, 0, width, height).data;
  const points: Pt[] = [];
  const step = 4;

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      if (imageData[(y * width + x) * 4 + 3] > 128) points.push({ x, y });
    }
  }
  return points;
}

export default function PhaoHoa() {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [isPaused, setIsPaused] = useState(false);
  const [titleText, setTitleText] = useState("GIAO THỪA 2026");
  const [hintText, setHintText] = useState("Chạm màn hình để nhận lời chúc năm mới");

  // refs for animation state (avoid re-render)
  const rafRef = useRef<number | null>(null);
  const stateRef = useRef<{
    width: number;
    height: number;
    fireworks: Firework[];
    particles: Particle[];
    yearParticles: { x: number; y: number; targetX: number; targetY: number; hue: number; alpha: number; active: boolean; isGreeting: boolean; life: number }[];
    appState: "WAITING" | "INTRO_2025" | "TRANSITION" | "SHOW_2026" | "RUNNING";
    stateTimer: number;
    flashOpacity: number;
    shake: number;
    wind: number;
  }>({
    width: 0,
    height: 0,
    fireworks: [],
    particles: [],
    yearParticles: [],
    appState: "WAITING",
    stateTimer: 0,
    flashOpacity: 0,
    shake: 0,
    wind: 0.02,
  });

  // audio
  const audioCtxRef = useRef<AudioContext | null>(null);

  const GREETINGS = ["AN KHANG", "THỊNH VƯỢNG", "VẠN SỰ", "NHƯ Ý", "TẤN LỘC", "PHÁT TÀI", "SỨC KHỎE", "BÌNH AN"];

  const config = {
    gravity: 0.06,
    friction: 0.96,
    launchChance: 0.05,
    primaryParticleCount: 100,
    secondaryParticleCount: 12,
  };

  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AC = (window.AudioContext || (window as any).webkitAudioContext) as typeof AudioContext;
      audioCtxRef.current = new AC();
    }
  };

  const playLaunchSound = () => {
    const audioCtx = audioCtxRef.current;
    if (!audioCtx || isPaused) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(60, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1000, audioCtx.currentTime + 1);

    gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 1);
  };

  const playExplosionSound = (isSecondary = false, volume = 0.5) => {
    const audioCtx = audioCtxRef.current;
    if (!audioCtx || isPaused) return;

    const bufferSize = audioCtx.sampleRate * (isSecondary ? 0.2 : 0.7);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(isSecondary ? 2000 : 400, audioCtx.currentTime);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(isSecondary ? volume / 4 : volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (isSecondary ? 0.15 : 0.7));

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    noise.start();
  };

  const drawSkyline = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.fillStyle = "#050505";
    const bWidth = 60;
    for (let i = 0; i < width; i += bWidth) {
      const bHeight = Math.sin(i * 0.1) * 20 + 60 + Math.cos(i * 0.5) * 30;
      ctx.fillRect(i, height - bHeight, bWidth, bHeight);
    }
  };

  const transitionTo2026 = () => {
    const s = stateRef.current;
    s.appState = "TRANSITION";
    const targetX = s.width / 2 + Math.min(s.width / 4, 200) * 0.6;
    const targetY = s.height / 2;

    s.fireworks.push(new Firework(s.width / 2, s.height, targetX, targetY, 45, true, playLaunchSound));
  };

  const explodeFirework = (fw: Firework) => {
    const s = stateRef.current;
    playExplosionSound(false, fw.isSpecial ? 1.2 : 0.7);

    s.flashOpacity = 0.3;
    s.shake = fw.isSpecial ? 20 : 8;

    if (fw.isSpecial) {
      s.appState = "SHOW_2026";
      s.stateTimer = 0;

      const points = getTextPoints("2026", Math.min(s.width / 3.5, 250), s.width, s.height);
      s.yearParticles = points.map((p) => ({
        x: p.x,
        y: p.y,
        targetX: p.x,
        targetY: p.y,
        hue: 50,
        alpha: 0,
        active: true,
        isGreeting: false,
        life: 9999,
      }));

      setTitleText("HAPPY NEW YEAR 2026");
      return;
    }

    if (s.appState === "RUNNING" && Math.random() < 0.2) {
      const text = GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
      const pts = getGreetingPoints(text, fw.x, fw.y, Math.min(s.width / 10, 50), s.width, s.height);
      pts.forEach((p) => {
        s.yearParticles.push({
          x: p.x,
          y: p.y,
          targetX: p.x,
          targetY: p.y,
          hue: fw.hue,
          alpha: 0,
          active: true,
          isGreeting: true,
          life: 150,
        });
      });
    }

    const types = ["circle", "heart", "flower", "star", "butterfly", "spiral", "ring", "willow"];
    const type = types[Math.floor(Math.random() * types.length)];
    const count = type === "willow" ? 150 : config.primaryParticleCount;

    for (let i = 0; i < count; i++) {
      let vx = 0,
        vy = 0;
      const t = (i / count) * Math.PI * 2;

      if (type === "heart") {
        vx = 16 * Math.pow(Math.sin(t), 3) * 0.55;
        vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.55;
      } else if (type === "flower") {
        const r = 10 + 6 * Math.sin(6 * t);
        vx = r * Math.cos(t);
        vy = r * Math.sin(t);
      } else if (type === "butterfly") {
        const r = Math.exp(Math.cos(t)) - 2 * Math.cos(4 * t) + Math.pow(Math.sin(t / 12), 5);
        vx = r * Math.sin(t) * 5;
        vy = -r * Math.cos(t) * 5;
      } else if (type === "star") {
        const p = 5;
        const innerR = 6,
          outerR = 14;
        const rel = ((t * p) / (Math.PI * 2)) % 1;
        const rr =
          rel < 0.5
            ? innerR + (outerR - innerR) * (rel * 2)
            : outerR - (outerR - innerR) * ((rel - 0.5) * 2);
        vx = rr * Math.cos(t - Math.PI / 2);
        vy = rr * Math.sin(t - Math.PI / 2);
      } else if (type === "ring") {
        const rr = 14;
        vx = rr * Math.cos(t);
        vy = rr * Math.sin(t);
      } else if (type === "spiral") {
        const rr = (i / count) * 18;
        vx = rr * Math.cos(t);
        vy = rr * Math.sin(t);
      } else if (type === "willow") {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 12 + 2;
        vx = Math.cos(angle) * speed;
        vy = Math.sin(angle) * speed;
      } else {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 15 + 2;
        vx = Math.cos(angle) * speed;
        vy = Math.sin(angle) * speed;
      }

      s.particles.push(new Particle(fw.x, fw.y, fw.hue, vx, vy, true, type !== "willow", type === "willow"));
    }
  };

  const resize = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.max(1, window.devicePixelRatio || 1);
    const w = window.innerWidth;
    const h = window.innerHeight;

    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    const ctx = canvas.getContext("2d")!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    stateRef.current.width = w;
    stateRef.current.height = h;
  };

  const restart = () => {
    const s = stateRef.current;
    s.fireworks = [];
    s.particles = [];
    s.yearParticles = [];
    s.appState = "WAITING";
    s.stateTimer = 0;
    s.flashOpacity = 0;
    s.shake = 0;
    setIsPaused(false);
    setTitleText("GIAO THỪA 2026");
    setHintText("Chạm vào màn hình để bắt đầu lễ hội");
  };

  useEffect(() => {
    resize();
    window.addEventListener("resize", resize);

    const canvas = canvasRef.current!;
    const onPointerDown = (e: PointerEvent) => {
      initAudio();

      const s = stateRef.current;

      if (s.appState === "WAITING") {
        s.appState = "INTRO_2025";
        s.stateTimer = 0;

        const points = getTextPoints("2025", Math.min(s.width / 3.5, 250), s.width, s.height);
        s.yearParticles = points.map((p) => ({
          x: p.x,
          y: p.y,
          targetX: p.x,
          targetY: p.y,
          hue: 210,
          alpha: 0,
          active: true,
          isGreeting: false,
          life: 9999,
        }));
      } else if (s.appState === "RUNNING" && !isPaused) {
        s.fireworks.push(new Firework(s.width / 2, s.height, e.clientX, e.clientY, Math.random() * 360, false, playLaunchSound));
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);

    const loop = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d")!;
      const s = stateRef.current;

      ctx.save();

      // shake
      if (s.shake > 0) {
        const sx = (Math.random() - 0.5) * s.shake;
        const sy = (Math.random() - 0.5) * s.shake;
        ctx.translate(sx, sy);
        s.shake *= 0.9;
      }

      // fade background
      ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
      ctx.fillRect(0, 0, s.width, s.height);

      drawSkyline(ctx, s.width, s.height);

      // flash
      if (s.flashOpacity > 0) {
        ctx.fillStyle = `rgba(255,255,255,${s.flashOpacity})`;
        ctx.fillRect(0, 0, s.width, s.height);
        s.flashOpacity -= 0.02;
      }

      if (!isPaused) {
        s.stateTimer++;

        if (s.appState === "INTRO_2025" && s.stateTimer > 150) transitionTo2026();

        if (s.appState === "SHOW_2026" && s.stateTimer > 180) {
          // explode text particles into sparkles
          s.yearParticles.forEach((p) => {
            for (let i = 0; i < 15; i++) {
              const angle = Math.random() * Math.PI * 2;
              const speed = Math.random() * 8 + 4;
              s.particles.push(new Particle(p.x, p.y, p.hue, Math.cos(angle) * speed, Math.sin(angle) * speed));
            }
            p.active = false;
          });
          s.yearParticles = [];
          s.appState = "RUNNING";
        }

        if (s.appState === "RUNNING" && Math.random() < config.launchChance) {
          s.fireworks.push(
            new Firework(
              Math.random() * s.width,
              s.height,
              Math.random() * s.width,
              Math.random() * (s.height * 0.6),
              Math.random() * 360,
              false,
              playLaunchSound
            )
          );
        }
      }

      // update/draw yearParticles
      s.yearParticles = s.yearParticles.filter((p) => {
        if (!p.active) return false;

        if (p.isGreeting && !isPaused) {
          p.targetX += s.wind * 2;
          p.targetY += config.gravity * 0.3;
          p.life--;
          if (p.life < 0) p.alpha -= 0.01;
          if (p.alpha <= 0 && p.life < 0) p.active = false;
        }

        // move ease
        p.x += (p.targetX - p.x) * 0.08;
        p.y += (p.targetY - p.y) * 0.08;

        if (p.alpha < 1 && p.life > 0) p.alpha += 0.02;

        ctx.fillStyle = `hsla(${p.hue}, 100%, 80%, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.isGreeting ? 1.3 : 2.2, 0, Math.PI * 2);
        ctx.fill();

        return p.active;
      });

      // fireworks
      s.fireworks = s.fireworks.filter((fw) => {
        const ok = fw.update(isPaused, explodeFirework);
        if (ok) fw.draw(ctx);
        return ok;
      });

      // particles
      s.particles = s.particles.filter((p) => {
        const ok = p.update(
          config,
          s.wind,
          isPaused,
          (np) => s.particles.push(np),
          () => playExplosionSound(true, 0.2)
        );
        if (ok) p.draw(ctx);
        return ok;
      });

      ctx.restore();
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaused]);

  return (
    <div className="relative w-full h-screen overflow-hidden select-none">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#000814_0%,#000_100%)]" />

      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* UI layer */}
      <div className="absolute top-6 left-6 z-20 text-white pointer-events-none drop-shadow-[0_0_15px_rgba(255,215,0,0.6)]">
        <h1 className="m-0 text-[28px] sm:text-[40px] font-light tracking-[6px] uppercase bg-[linear-gradient(45deg,#fff,#ffd700,#ff8c00,#fff)] bg-[length:200%_auto] bg-clip-text text-transparent animate-[shine_3s_linear_infinite]">
          {titleText}
        </h1>
        <p className="mt-2 text-sm sm:text-base opacity-80 text-[#ffd700]">{hintText}</p>
      </div>

      {/* Controls - Modern Floating Bar */}
<div className="fixed bottom-5 right-5 z-30">
  <div
    className="
      pointer-events-auto
      flex items-center gap-2
      rounded-2xl
      border border-white/10
      bg-white/10
      backdrop-blur-2xl
      shadow-[0_20px_60px_rgba(0,0,0,0.45)]
      px-2 py-2
    "
  >
    {/* Back */}
    <button
      onClick={() => navigate(-1)}
      className="
        group inline-flex items-center gap-2
        rounded-xl
        px-3.5 py-2.5
        text-sm font-semibold text-white
        hover:bg-white/10
        active:scale-[0.98]
        transition
        focus:outline-none focus:ring-2 focus:ring-white/30
      "
      aria-label="Quay lại"
    >
      <svg className="h-5 w-5 opacity-90 group-hover:opacity-100" viewBox="0 0 24 24" fill="none">
        <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="hidden sm:inline">Quay lại</span>
    </button>

    {/* Divider */}
    <div className="h-7 w-px bg-white/15" />

    {/* Pause/Resume */}
    <button
      onClick={() => setIsPaused((v) => !v)}
      className="
        group inline-flex items-center gap-2
        rounded-xl
        px-3.5 py-2.5
        text-sm font-semibold text-white
        hover:bg-white/10
        active:scale-[0.98]
        transition
        focus:outline-none focus:ring-2 focus:ring-white/30
      "
      aria-label={isPaused ? "Tiếp tục" : "Tạm dừng"}
    >
      {isPaused ? (
        <svg className="h-5 w-5 opacity-90 group-hover:opacity-100" viewBox="0 0 24 24" fill="none">
          <path d="M8.5 7.5v9l8-4.5-8-4.5z" fill="currentColor" />
        </svg>
      ) : (
        <svg className="h-5 w-5 opacity-90 group-hover:opacity-100" viewBox="0 0 24 24" fill="none">
          <path d="M7.5 6.5v11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M16.5 6.5v11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      )}
      <span className="hidden sm:inline">{isPaused ? "Tiếp tục" : "Tạm dừng"}</span>
      <span
        className={`
          ml-1 inline-block h-2 w-2 rounded-full
          ${isPaused ? "bg-white/40" : "bg-emerald-400"}
        `}
        aria-hidden="true"
      />
    </button>

    {/* Divider */}
    <div className="h-7 w-px bg-white/15" />

    {/* Restart */}
    <button
      onClick={restart}
      className="
        group inline-flex items-center gap-2
        rounded-xl
        px-3.5 py-2.5
        text-sm font-semibold text-white
        hover:bg-white/10
        active:scale-[0.98]
        transition
        focus:outline-none focus:ring-2 focus:ring-white/30
      "
      aria-label="Khởi động lại"
    >
      <svg className="h-5 w-5 opacity-90 group-hover:opacity-100 group-hover:rotate-180 transition-transform duration-300" viewBox="0 0 24 24" fill="none">
        <path
          d="M20 12a8 8 0 10-2.34 5.66"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M20 7v5h-5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="hidden sm:inline">Reset</span>
    </button>
  </div>
</div>


      {/* keyframes */}
      <style>{`
        @keyframes shine { to { background-position: 200% center; } }
      `}</style>
    </div>
  );
}
