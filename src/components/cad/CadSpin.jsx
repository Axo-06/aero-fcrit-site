import { useEffect, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { cn } from "../../lib/utils.js";

const AUTO_SPEED = 10; // frames per second before the visitor takes over
const mod = (n, m) => ((n % m) + m) % m;

/**
 * Drag-to-spin turntable made of pre-rendered transparent images, so no CAD geometry is sent.
 * clip: { frames: "/media/cad/<name>/", count, start } with files 000.webp, 001.webp, ...
 */
export default function CadSpin({ clip, name, onError }) {
  const { frames, count, start = 0 } = clip;
  const canvasRef = useRef(null);
  const control = useRef(null);
  const [touched, setTouched] = useState(false);
  const [degrees, setDegrees] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const images = new Array(count);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = !!navigator.connection?.saveData;
    let position = start;
    let velocity = 0; // frames per second
    let auto = !still && !saveData;
    let dragging = false;
    let visible = false;
    let loading = false;
    let disposed = false;
    let raf = 0;
    let last = 0;
    let drawn = null;

    // Nearest loaded frame, so dragging works while the rest are still arriving
    const nearest = (i) => {
      for (let d = 0; d <= count / 2; d++) {
        const img = images[mod(i + d, count)] || images[mod(i - d, count)];
        if (img) return img;
      }
      return null;
    };
    const draw = () => {
      const img = nearest(mod(Math.round(position), count));
      if (!img || img === drawn) return;
      if (canvas.width !== img.naturalWidth) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      drawn = img;
    };
    const report = () => setDegrees(Math.round((mod(Math.round(position - start), count) * 360) / count));

    const tick = (now) => {
      raf = 0;
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (!dragging) {
        if (auto) position += AUTO_SPEED * dt;
        else {
          position += velocity * dt;
          velocity *= Math.exp(-4 * dt);
          if (Math.abs(velocity) < 1) velocity = 0;
        }
      }
      draw();
      if (auto || velocity) run();
      else if (!dragging) report();
    };
    const run = () => {
      if (raf || !visible || disposed) return;
      if (!last) last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf) last = 0;
      run();
    };

    const load = (i) =>
      new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          images[i] = img;
          drawn = null;
          if (!disposed) draw();
          resolve();
        };
        img.onerror = reject;
        img.src = `${frames}${String(i).padStart(3, "0")}.webp`;
      });
    // Coarse to fine: every 8th frame first, then the gaps
    const loadRest = async () => {
      if (loading) return;
      loading = true;
      const order = [...new Set([8, 4, 2, 1].flatMap((step) => Array.from({ length: Math.ceil(count / step) }, (_, n) => n * step)))];
      const worker = async () => {
        while (order.length && !disposed) {
          const i = order.shift();
          if (!images[i]) await load(i).catch(() => {});
        }
      };
      await Promise.all(Array.from({ length: 6 }, worker));
    };

    const takeOver = () => {
      auto = false;
      velocity = 0;
      setTouched(true);
      loadRest();
    };

    let x = 0;
    let time = 0;
    const down = (e) => {
      if (e.button) return;
      takeOver();
      dragging = true;
      x = e.clientX;
      time = e.timeStamp;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (!dragging) return;
      const step = (-(e.clientX - x) / canvas.clientWidth) * count; // one full width = one full turn
      const dt = Math.max(e.timeStamp - time, 1) / 1000;
      velocity = still ? 0 : 0.6 * velocity + 0.4 * (step / dt);
      position += step;
      x = e.clientX;
      time = e.timeStamp;
      draw();
    };
    const up = (e) => {
      if (!dragging) return;
      dragging = false;
      if (e.type === "pointercancel" || e.timeStamp - time > 80) velocity = 0; // held still before release
      velocity = Math.max(-count, Math.min(count, velocity));
      wake();
      report();
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);

    control.current = (to) => {
      takeOver();
      position = to === "home" ? start : Math.round(position) + to;
      draw();
      report();
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) {
          if (!saveData) loadRest();
          wake();
        } else {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { rootMargin: "200px 0px" }
    );
    load(start).then(
      () => !disposed && io.observe(canvas),
      () => !disposed && onError()
    );

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, [frames, count, start]);

  const onKeyDown = (e) => {
    const to = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, Home: "home" }[e.key];
    if (!to) return;
    e.preventDefault();
    control.current?.(to);
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="slider"
        aria-label={`Turn the ${name} model`}
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={degrees}
        aria-valuetext={`${degrees} degrees`}
        onKeyDown={onKeyDown}
        onContextMenu={(e) => e.preventDefault()}
        className="absolute inset-0 h-full w-full cursor-grab touch-pan-y select-none object-contain active:cursor-grabbing"
      />
      <p
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-center gap-2 font-mono text-micro uppercase text-inkdim transition-opacity duration-500",
          touched && "opacity-0"
        )}
      >
        <MoveHorizontal size={15} strokeWidth={1.5} /> Drag to turn
      </p>
    </>
  );
}
