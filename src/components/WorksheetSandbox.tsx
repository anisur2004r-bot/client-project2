/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, MouseEvent, TouchEvent } from "react";
import { Sparkles, Printer, CheckCircle, RotateCcw, Award } from "lucide-react";

export default function WorksheetSandbox() {
  const [activeTask, setActiveTask] = useState<"tracing" | "counting" | "logic">("tracing");
  const [countedValue, setCountedValue] = useState<number | null>(null);
  const [isCountingCorrect, setIsCountingCorrect] = useState<boolean | null>(null);
  const [isTracingCompleted, setIsTracingCompleted] = useState<boolean>(false);
  const [canvasDimensions, setCanvasDimensions] = useState({ width: 400, height: 260 });

  // Tracing Sandbox Canvas State
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDrawingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });

  // Track Resize of Canvas Container safely
  useEffect(() => {
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        // set canvas size based on wrapper box to remain fully responsive
        setCanvasDimensions({
          width: width || 380,
          height: Math.min(height || 260, 260)
        });
      }
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  // Set up background template guide on Canvas
  useEffect(() => {
    drawCanvasTemplate();
  }, [canvasDimensions, activeTask]);

  const drawCanvasTemplate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear Canvas fully
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Responsive sizing variables
    const w = canvas.width;
    const h = canvas.height;

    // Draw peaceful paper margins
    ctx.strokeStyle = "#F2EDE4";
    ctx.lineWidth = 1;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    // Draw horizontal guidelines like handwriting paper
    ctx.strokeStyle = "#8DA39930"; // clean minimal brand-sage guidelines
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(10, h * 0.35);
    ctx.lineTo(w - 10, h * 0.35);
    ctx.moveTo(10, h * 0.5);
    ctx.lineTo(w - 10, h * 0.5);
    ctx.moveTo(10, h * 0.65);
    ctx.lineTo(w - 10, h * 0.65);
    ctx.stroke();
    ctx.setLineDash([]);

    if (activeTask === "tracing") {
      // Draw wavy path guideline
      ctx.strokeStyle = "#EAE2D8"; // clean linen path
      ctx.lineWidth = 4;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(30, h * 0.5);
      
      // Draw standard sinusoidal wave
      for (let x = 30; x < w - 30; x++) {
        const y = h * 0.5 + Math.sin((x - 30) * 0.02) * 50;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw start point circle
      ctx.fillStyle = "#F2EDE4";
      ctx.strokeStyle = "#8DA399";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(30, h * 0.5, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Write START label
      ctx.fillStyle = "#8DA399";
      ctx.font = "bold 9px sans-serif";
      ctx.fillText("START", 20, h * 0.5 + 24);

      // Draw finish star/circle
      ctx.fillStyle = "#FDFBF7";
      ctx.strokeStyle = "#8DA399";
      ctx.lineWidth = 2;
      ctx.beginPath();
      // Finish coordinates
      const fx = w - 30;
      const fy = h * 0.5 + Math.sin((fx - 30) * 0.02) * 50;
      ctx.arc(fx, fy, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Write FINISH
      ctx.fillStyle = "#2C3333";
      ctx.fillText("FINISH", fx - 16, fy + 24);
    }
  };

  // Tracing drawing triggers
  const getMousePos = (e: MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const getTouchPos = (e: TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || e.touches.length === 0) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.touches[0].clientX - rect.left,
      y: e.touches[0].clientY - rect.top,
    };
  };

  const startDrawing = (x: number, y: number) => {
    isDrawingRef.current = true;
    lastPosRef.current = { x, y };
  };

  const drawLine = (x: number, y: number) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.strokeStyle = "#2C3333"; // deep slate-forest charcoal trace line
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    ctx.lineTo(x, y);
    ctx.stroke();

    lastPosRef.current = { x, y };

    // Check if close to finish coordinates
    const fx = canvas.width - 30;
    const fy = canvas.height * 0.5 + Math.sin((fx - 30) * 0.02) * 50;
    const distToFinish = Math.hypot(x - fx, y - fy);
    if (distToFinish < 25 && !isTracingCompleted) {
      setIsTracingCompleted(true);
    }
  };

  const stopDrawing = () => {
    isDrawingRef.current = false;
  };

  const restartTracing = () => {
    setIsTracingCompleted(false);
    drawCanvasTemplate();
  };

  const handleCountingSelection = (val: number) => {
    setCountedValue(val);
    if (val === 4) {
      setIsCountingCorrect(true);
    } else {
      setIsCountingCorrect(false);
    }
  };

  return (
    <div className="bg-brand-cream rounded-3xl p-5 md:p-6 border border-brand-tan shadow-lg max-w-md mx-auto space-y-5" id="parent-sandbox">
      {/* Activity Title Banner */}
      <div className="flex items-center justify-between border-b border-brand-tan pb-3.5">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-brand-sage block">
            {activeTask === "tracing" && "Sensorimotor: Handwriting Prep"}
            {activeTask === "counting" && "Mathematical: Quantity Concept"}
            {activeTask === "logic" && "Logical reasoning: Shapes pairing"}
          </span>
          <h4 className="font-semibold text-sm text-brand-sage-dark mt-0.5" id="sandbox-header-title">
            {activeTask === "tracing" && "Worksheet #8: Pencil Coordination Waves"}
            {activeTask === "counting" && "Worksheet #4: Counting Woodland Mushrooms"}
            {activeTask === "logic" && "Worksheet #11: Geo Shape Silhouette Matching"}
          </h4>
        </div>
        <span className="text-xs bg-brand-sage-light text-brand-sage-dark px-2.5 py-1 rounded-full font-medium">
          Ages 3-6
        </span>
      </div>

      {/* Screen Interactive Playground Container */}
      <div className="relative bg-brand-cream rounded-2xl border border-brand-tan/80 shadow-inner overflow-hidden flex flex-col justify-between select-none min-h-[300px]">
        {activeTask === "tracing" && (
          <div className="p-3 flex-1 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between text-[11px] text-brand-charcoal/60">
              <span className="flex items-center text-brand-sage font-medium">
                ✏️ Touch or Drag mouse to practice trace pathway!
              </span>
              <button
                onClick={restartTracing}
                className="flex items-center space-x-1 hover:text-brand-sage-dark transition-colors"
                id="reset-tracing-btn"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Interactive Drawing Canvas */}
            <div ref={containerRef} className="relative w-full bg-white rounded-xl border border-brand-tan/60 touch-none flex items-center justify-center">
              <canvas
                ref={canvasRef}
                width={canvasDimensions.width}
                height={canvasDimensions.height}
                onMouseDown={(e) => {
                  const pos = getMousePos(e);
                  startDrawing(pos.x, pos.y);
                }}
                onMouseMove={(e) => {
                  const pos = getMousePos(e);
                  drawLine(pos.x, pos.y);
                }}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={(e) => {
                  const pos = getTouchPos(e);
                  startDrawing(pos.x, pos.y);
                }}
                onTouchMove={(e) => {
                  const pos = getTouchPos(e);
                  drawLine(pos.x, pos.y);
                }}
                onTouchEnd={stopDrawing}
                className="block cursor-crosshair rounded-xl bg-white"
              />

              {isTracingCompleted && (
                <div className="absolute inset-0 bg-brand-sage/90 backdrop-blur-xs flex flex-col items-center justify-center text-center p-4">
                  <div className="w-12 h-12 bg-brand-cream rounded-full flex items-center justify-center text-brand-sage mb-2 shadow-sm animate-bounce">
                    <Award className="w-6 h-6" />
                  </div>
                  <h5 className="font-bold text-sm text-brand-cream serif-title uppercase tracking-wider">Wonderful tracing practice!</h5>
                  <p className="text-[11px] text-brand-cream/80 max-w-[240px] mt-1 leading-normal">
                    This activity aids proprioceptive muscle memory. In the PDF bundle, this sheet is repeated for letters A to Z.
                  </p>
                  <button
                    onClick={restartTracing}
                    className="mt-3 bg-brand-cream text-brand-sage-dark hover:bg-brand-sage-light text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-lg transition-all"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTask === "counting" && (
          <div className="p-4 space-y-4 flex-1 flex flex-col justify-between">
            <span className="text-[11px] text-brand-charcoal/80 block font-medium">
              🌲 Tap each mushroom to help your child count, then choose the correct digit below:
            </span>

            {/* Simulated worksheet page with items */}
            <div className="bg-white rounded-xl p-4 border border-brand-tan space-y-4 flex-1 flex flex-col justify-center">
              <div className="flex justify-center gap-4 py-2">
                {[1, 2, 3, 4].map((i) => (
                  <button
                    key={i}
                    className="w-12 h-12 rounded-xl bg-brand-tan/50 border border-dashed border-brand-sage/30 hover:bg-brand-tan text-brand-sage flex items-center justify-center transition-transform hover:scale-105"
                  >
                    <svg viewBox="0 0 24 24" className="w-8 h-8 fill-brand-sage stroke-none">
                      {/* Custon cute SVG mushroom path */}
                      <path d="M12,2A7,7,0,0,0,5,9a1,1,0,0,0,.5.87A6.1,6.1,0,0,0,9,11v7H7a1,1,0,0,0,0,2h10a1,1,0,0,0,0,-2H15V11a6.1,6.1,0,0,0,3.5-1.13A1,1,0,0,0,19,9,7,7,0,0,0,12,2Z" />
                    </svg>
                  </button>
                ))}
              </div>

              <div className="text-center">
                <span className="text-xs text-brand-charcoal/60">How many mushrooms do you see in the forest?</span>
              </div>

              {/* Multiple choice values */}
              <div className="grid grid-cols-3 gap-2">
                {[3, 4, 5].map((val) => (
                  <button
                    key={val}
                    onClick={() => handleCountingSelection(val)}
                    className={`text-sm font-bold py-2 px-3 rounded-xl border transition-all ${
                      countedValue === val
                        ? val === 4
                          ? "bg-brand-sage text-white border-brand-sage"
                          : "bg-brand-sage text-white border-brand-sage/80"
                        : "bg-brand-sage-light text-brand-sage-dark border-brand-tan hover:bg-brand-tan/60"
                    }`}
                  >
                    {val} mushrooms
                  </button>
                ))}
              </div>
            </div>

            {/* Counting validation feedback */}
            {isCountingCorrect !== null && (
              <div className={`p-2.5 rounded-xl text-center text-xs font-semibold ${
                isCountingCorrect ? "bg-brand-sage-light text-brand-sage-dark" : "bg-red-50 text-red-700"
              }`}>
                {isCountingCorrect ? (
                  <span className="flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 mr-1 text-brand-sage" /> Correct Quantity! 4 Mushrooms.
                  </span>
                ) : (
                  <span>Oops! Let's count them one more time together.</span>
                )}
              </div>
            )}
          </div>
        )}

        {activeTask === "logic" && (
          <div className="p-4 space-y-4 flex-1 flex flex-col justify-between">
            <span className="text-[11px] text-brand-sage block font-medium">
              🧩 Early categorisation: Drag-lines or connect geometric silhouettes!
            </span>

            <div className="bg-white rounded-xl p-4 border border-brand-tan space-y-4">
              <div className="text-center font-serif text-xs italic text-brand-sage border-b border-dashed border-brand-tan pb-2">
                Match left shapes with right objects
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Left shape silhouettes */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-2.5 border border-dashed border-brand-tan rounded-xl bg-brand-cream">
                    <div className="w-6 h-6 bg-slate-200 rounded-sm"></div>
                    <span className="text-[10px] text-brand-charcoal/60">Square</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 border border-dashed border-brand-tan rounded-xl bg-brand-cream">
                    <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-b-[24px] border-b-slate-200"></div>
                    <span className="text-[10px] text-brand-charcoal/60">Triangle</span>
                  </div>
                </div>

                {/* Right real-world counterparts */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-2.5 border border-dashed border-brand-tan rounded-xl bg-brand-cream hover:bg-brand-sage-light/50 cursor-pointer transition-colors">
                    <span className="text-[10px] text-brand-charcoal/60">Pizza slice</span>
                    <div className="w-2 h-2 rounded-full bg-brand-sage"></div>
                  </div>
                  <div className="flex items-center justify-between p-2.5 border border-dashed border-brand-tan rounded-xl bg-brand-cream hover:bg-brand-sage-light/50 cursor-pointer transition-colors">
                    <span className="text-[10px] text-brand-charcoal/60">Gift box</span>
                    <div className="w-2 h-2 rounded-full bg-brand-sage-dark"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-sage-light text-brand-sage-dark rounded-xl p-3 text-center text-xs">
              💡 <b>Did you know?</b> Abstract visual taxonomy rules prepare the brain's pathways for logic concepts.
            </div>
          </div>
        )}
      </div>

      {/* Task selection bar */}
      <div className="grid grid-cols-3 gap-2 border-t border-brand-tan pt-4">
        {[
          { type: "tracing", label: "1. Paint Waves" },
          { type: "counting", label: "2. Count Items" },
          { type: "logic", label: "3. Geo Logic" }
        ].map((item) => (
          <button
            key={item.type}
            onClick={() => {
              setActiveTask(item.type as any);
              setCountedValue(null);
              setIsCountingCorrect(null);
              setIsTracingCompleted(false);
            }}
            className={`text-[10px] uppercase font-bold py-2 px-1 rounded-xl text-center tracking-wide transition-all ${
              activeTask === item.type
                ? "bg-brand-sage text-white shadow-xs"
                : "bg-brand-sage-light text-brand-sage hover:bg-brand-tan"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Print Trigger Button */}
      <div className="mt-2 bg-brand-sage-light rounded-2xl p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3 text-left">
          <div className="w-8 h-8 rounded-full bg-brand-cream flex items-center justify-center text-brand-sage">
            <Printer className="w-4 h-4" />
          </div>
          <div>
            <span className="block text-xs font-bold text-brand-sage-dark">Test Domestic Printing</span>
            <span className="block text-[10px] text-brand-sage">Standard A4 &amp; US Letter</span>
          </div>
        </div>
        <button
          onClick={() => window.print()}
          className="bg-brand-cream hover:bg-brand-tan text-brand-sage-dark text-[10px] font-bold uppercase tracking-wider py-1.5 px-3.5 rounded-lg border border-brand-tan transition-all shadow-xs shrink-0"
        >
          Print Now
        </button>
      </div>
    </div>
  );
}
