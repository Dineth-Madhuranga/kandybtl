import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, useTransform, useSpring, useScroll, useMotionValue } from "motion/react";

// --- FlipCard Component ---
const IMG_WIDTH = 60;
const IMG_HEIGHT = 85;

function FlipCard({ src, index, target }) {
  return (
    <motion.div
      animate={{
        x: target.x,
        y: target.y,
        rotate: target.rotation,
        scale: target.scale,
        opacity: target.opacity,
      }}
      transition={{
        type: "spring",
        stiffness: 40,
        damping: 15,
      }}
      style={{
        position: "absolute",
        width: IMG_WIDTH,
        height: IMG_HEIGHT,
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      className="cursor-pointer group"
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ rotateY: 180 }}
      >
        {/* Front Face */}
        <div
          className="absolute inset-0 h-full w-full overflow-hidden rounded-xl shadow-lg bg-asphalt"
          style={{ backfaceVisibility: "hidden" }}
        >
          <img
            src={src}
            alt={`Kandy BTL outdoor advertising project ${index + 1}`}
            width={IMG_WIDTH}
            height={IMG_HEIGHT}
            className="h-full w-full object-cover"
            decoding="async"
          />
          <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-transparent" />
        </div>

        {/* Back Face */}
        <div
          className="absolute inset-0 h-full w-full overflow-hidden rounded-xl shadow-lg bg-asphalt flex flex-col items-center justify-center p-4 border border-brand-light/30"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="text-center">
            <p className="text-[8px] font-bold text-brand-light uppercase tracking-widest mb-1">View</p>
            <p className="text-xs font-medium text-chalk">Project</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// --- Config ---
const TOTAL_IMAGES = 20;

const IMAGES = [
  "/images/work/project-01.webp",
  "/images/work/project-02.webp",
  "/images/work/project-03.webp",
  "/images/work/project-04.webp",
  "/images/work/project-05.webp",
  "/images/work/project-06.webp",
  "/images/work/project-07.webp",
  "/images/work/project-08.webp",
  "/images/work/project-09.webp",
  "/images/work/project-10.webp",
  "/images/work/project-11.webp",
  "/images/work/project-12.webp",
  "/images/work/project-13.webp",
  "/images/work/project-14.webp",
  // Repeat a selection to fill the 20-card circle
  "/images/work/project-01.webp",
  "/images/work/project-04.webp",
  "/images/work/project-09.webp",
  "/images/work/project-12.webp",
  "/images/work/project-03.webp",
  "/images/work/project-13.webp",
];

const lerp = (start, end, t) => start * (1 - t) + end * t;

export default function ScrollMorphHero({ children }) {
  const [introPhase, setIntroPhase] = useState("scatter");
  const [introComplete, setIntroComplete] = useState(false);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });

  // Refs
  const wrapperRef = useRef(null);
  const stickyRef = useRef(null);

  // --- Scroll-driven animation (replaces virtual scroll) ---
  // The wrapper is 400vh tall; the hero sticks while scrolling through it.
  // scrollYProgress 0→1 drives the entire animation after intro.
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  // Phase 1: Circle → Arc morph (0% → 25% of scroll)
  const morphProgress = useTransform(scrollYProgress, [0, 0.25], [0, 1]);
  const smoothMorph = useSpring(morphProgress, { stiffness: 50, damping: 20 });

  // Phase 2: Arc rotation/shuffle (25% → 100% of scroll)
  const scrollRotate = useTransform(scrollYProgress, [0.25, 1], [0, 360]);
  const smoothScrollRotate = useSpring(scrollRotate, { stiffness: 50, damping: 20 });

  // --- Container Size ---
  useEffect(() => {
    if (!stickyRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });
    observer.observe(stickyRef.current);

    setContainerSize({
      width: stickyRef.current.offsetWidth,
      height: stickyRef.current.offsetHeight,
    });

    return () => observer.disconnect();
  }, []);

  // --- Mouse Parallax ---
  const mouseX = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 30, damping: 20 });

  useEffect(() => {
    const container = stickyRef.current;
    if (!container) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const relativeX = e.clientX - rect.left;
      const normalizedX = (relativeX / rect.width) * 2 - 1;
      mouseX.set(normalizedX * 100);
    };
    container.addEventListener("mousemove", handleMouseMove);
    return () => container.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX]);

  // --- Intro Sequence (one-time on mount) ---
  useEffect(() => {
    const timer1 = setTimeout(() => setIntroPhase("line"), 500);
    const timer2 = setTimeout(() => {
      setIntroPhase("circle");
      setIntroComplete(true);
    }, 2500);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // --- Random Scatter Positions (memoized) ---
  const scatterPositions = useMemo(() => {
    return IMAGES.map(() => ({
      x: (Math.random() - 0.5) * 1500,
      y: (Math.random() - 0.5) * 1000,
      rotation: (Math.random() - 0.5) * 180,
      scale: 0.6,
      opacity: 0,
    }));
  }, []);

  // --- Read motion values for rendering ---
  const [morphValue, setMorphValue] = useState(0);
  const [rotateValue, setRotateValue] = useState(0);
  const [parallaxValue, setParallaxValue] = useState(0);

  useEffect(() => {
    const unsubs = [
      smoothMorph.on("change", setMorphValue),
      smoothScrollRotate.on("change", setRotateValue),
      smoothMouseX.on("change", setParallaxValue),
    ];
    return () => unsubs.forEach((u) => u());
  }, [smoothMorph, smoothScrollRotate, smoothMouseX]);

  // --- Content Opacity (fades in when arc is formed) ---
  const contentOpacity = useTransform(smoothMorph, [0.8, 1], [0, 1]);
  const contentY = useTransform(smoothMorph, [0.8, 1], [20, 0]);

  return (
    <div ref={wrapperRef} className="relative" style={{ height: "400vh" }}>
      {/* Sticky hero stays in view while user scrolls through the 400vh wrapper */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full bg-vanta overflow-hidden pt-20"
      >
        <div
          className="flex h-full w-full flex-col items-center justify-center"
          style={{ perspective: "1000px" }}
        >
          {/* Intro Text (visible during circle phase, fades out as morph begins) */}
          <div className="absolute z-[5] flex flex-col items-center justify-center text-center pointer-events-none top-1/2 -translate-y-1/2 px-6">
            <motion.h1
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={
                introPhase === "circle" && morphValue < 0.5
                  ? { opacity: 1 - morphValue * 2, y: 0, filter: "blur(0px)" }
                  : introPhase !== "circle"
                  ? { opacity: 0, y: 20, filter: "blur(10px)" }
                  : { opacity: 0, filter: "blur(10px)" }
              }
              transition={{ duration: 1 }}
              className="text-2xl font-display font-bold tracking-tight text-chalk md:text-5xl"
            >
              DRIVING BRAND VISIBILITY
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={
                introPhase === "circle" && morphValue < 0.5
                  ? { opacity: 0.5 - morphValue }
                  : { opacity: 0 }
              }
              transition={{ duration: 1, delay: 0.2 }}
              className="mt-4 text-xs font-bold tracking-[0.2em] text-brand-light uppercase font-body"
            >
              SCROLL TO EXPLORE
            </motion.p>
          </div>

          {/* Arc Active Content (fades in when arc is formed) */}
          <motion.div
            style={{ opacity: contentOpacity, y: contentY }}
            className="absolute top-[10%] z-10 flex flex-col items-center justify-center text-center pointer-events-none px-6"
          >
            {children}
          </motion.div>

          {/* Card Animation Container */}
          <div className="relative flex items-center justify-center w-full h-full">
            {IMAGES.slice(0, TOTAL_IMAGES).map((src, i) => {
              let target = { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 };

              // --- Intro phases (timer-driven, before scroll takes over) ---
              if (introPhase === "scatter") {
                target = scatterPositions[i];
              } else if (introPhase === "line") {
                const lineSpacing = 70;
                const lineTotalWidth = TOTAL_IMAGES * lineSpacing;
                const lineX = i * lineSpacing - lineTotalWidth / 2;
                target = { x: lineX, y: 0, rotation: 0, scale: 1, opacity: 1 };
              } else {
                // --- Circle phase + scroll-driven morph ---
                const isMobile = containerSize.width < 768;
                const minDimension = Math.min(containerSize.width, containerSize.height);

                // A. Circle position (base state at scroll = 0)
                const circleRadius = Math.min(minDimension * 0.35, 350);
                const circleAngle = (i / TOTAL_IMAGES) * 360;
                const circleRad = (circleAngle * Math.PI) / 180;
                const circlePos = {
                  x: Math.cos(circleRad) * circleRadius,
                  y: Math.sin(circleRad) * circleRadius,
                  rotation: circleAngle + 90,
                };

                // B. Bottom arc position (morphed state)
                const baseRadius = Math.min(containerSize.width, containerSize.height * 1.5);
                const arcRadius = baseRadius * (isMobile ? 1.4 : 1.1);
                const arcApexY = containerSize.height * (isMobile ? 0.35 : 0.25);
                const arcCenterY = arcApexY + arcRadius;
                const spreadAngle = isMobile ? 100 : 130;
                const startAngle = -90 - spreadAngle / 2;
                const step = spreadAngle / (TOTAL_IMAGES - 1);

                // C. Scroll rotation (shuffle cards along arc)
                const scrollProgress = Math.min(Math.max(rotateValue / 360, 0), 1);
                const maxRotation = spreadAngle * 0.8;
                const boundedRotation = -scrollProgress * maxRotation;

                const currentArcAngle = startAngle + i * step + boundedRotation;
                const arcRad = (currentArcAngle * Math.PI) / 180;

                const arcPos = {
                  x: Math.cos(arcRad) * arcRadius + parallaxValue,
                  y: Math.sin(arcRad) * arcRadius + arcCenterY,
                  rotation: currentArcAngle + 90,
                  scale: isMobile ? 1.4 : 1.8,
                };

                // D. Interpolate circle → arc based on morph progress
                target = {
                  x: lerp(circlePos.x, arcPos.x, morphValue),
                  y: lerp(circlePos.y, arcPos.y, morphValue),
                  rotation: lerp(circlePos.rotation, arcPos.rotation, morphValue),
                  scale: lerp(1, arcPos.scale, morphValue),
                  opacity: 1,
                };
              }

              return (
                <FlipCard
                  key={i}
                  src={src}
                  index={i}
                  target={target}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
