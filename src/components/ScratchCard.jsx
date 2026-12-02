import { useRef, useEffect, useState, useCallback } from "react";
import { Sparkles, RotateCcw } from "lucide-react";
import { cn } from "../utils/cn";

export default function ScratchCard({
  width = 360,
  height = 200,
  brushSize = 24,
  revealThreshold = 50,
  coverLabel = "SCRATCH TO REVEAL",
  coverSublabel = "Priority Consultation & Proposal Perks",
  children,
  className = "",
}) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  const drawCover = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.globalCompositeOperation = "source-over";

    // Luxury brushed gold metallic gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#B8893A");
    grad.addColorStop(0.35, "#E4C178");
    grad.addColorStop(0.65, "#C8A25D");
    grad.addColorStop(1, "#9A7029");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle diagonal foil pattern
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 1;
    for (let x = -height; x < width + height; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height, height);
      ctx.stroke();
    }

    // Center foil text
    ctx.fillStyle = "#111827";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "700 13px Inter, system-ui, sans-serif";
    ctx.fillText(coverLabel, width / 2, height / 2 - 10);

    ctx.fillStyle = "rgba(17, 24, 39, 0.78)";
    ctx.font = "500 11px Inter, system-ui, sans-serif";
    ctx.fillText(coverSublabel, width / 2, height / 2 + 12);

    setIsRevealed(false);
  }, [width, height, coverLabel, coverSublabel]);

  useEffect(() => {
    drawCover();
  }, [drawCover]);

  const checkRevealPercentage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparentPixels = 0;
    const sampleStep = 16; // sample every 4th pixel for fast calculation
    let totalSamples = 0;

    for (let i = 3; i < imageData.length; i += sampleStep) {
      totalSamples++;
      if (imageData[i] < 128) {
        transparentPixels++;
      }
    }

    const percent = totalSamples > 0 ? (transparentPixels / totalSamples) * 100 : 0;
    if (percent >= revealThreshold) {
      setIsRevealed(true);
    }
  }, [isRevealed, revealThreshold]);

  const getPointerPos = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = width / rect.width;
    const scaleY = height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const scratchAt = (pos) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = brushSize * 2;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, brushSize, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPointRef.current = pos;
  };

  const handlePointerDown = (e) => {
    if (isRevealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(getPointerPos(e));
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || isRevealed) return;
    scratchAt(getPointerPos(e));
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkRevealPercentage();
  };

  return (
    <div className={cn("space-y-2.5", className)}>
      <div
        className="relative w-full overflow-hidden rounded-2xl border border-[#C8A25D]/40 bg-[#111827] text-white shadow-sm select-none"
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        {/* Revealed Content Underneath */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
          {children || (
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C8A25D]/20 text-[#C8A25D] text-[11px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Unlocked</span>
              </div>
              <p className="text-base sm:text-lg font-extrabold text-white">
                Complimentary Discovery &amp; Concept Audit
              </p>
              <p className="text-xs text-gray-300">
                Mention code <strong className="text-[#C8A25D]">SUNSHINEVIP</strong> in your enquiry for priority scheduling.
              </p>
            </div>
          )}
        </div>

        {/* Scratchable Foil Canvas */}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={cn(
            "absolute inset-0 w-full h-full touch-none cursor-crosshair transition-opacity duration-500",
            isRevealed ? "opacity-0 pointer-events-none" : "opacity-100"
          )}
          aria-label="Interactive scratch card"
        />
      </div>

      <div className="flex items-center justify-between text-[11px] text-gray-500 px-1">
        <span>{isRevealed ? "Offer revealed!" : "Drag across the gold foil to scratch"}</span>
        <div className="flex items-center gap-3">
          {!isRevealed && (
            <button
              type="button"
              onClick={() => setIsRevealed(true)}
              className="font-semibold text-[#A67C1E] hover:underline cursor-pointer"
            >
              Tap to Reveal
            </button>
          )}
          {isRevealed && (
            <button
              type="button"
              onClick={drawCover}
              className="inline-flex items-center gap-1 font-semibold text-gray-600 hover:text-[#111827] cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
