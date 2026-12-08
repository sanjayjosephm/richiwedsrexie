"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Sprig } from "./Florals";

type Stage = "closed" | "opening" | "gone";

export default function Envelope({ names }: { names: string }) {
  const [stage, setStage] = useState<Stage>("closed");

  useEffect(() => {
    document.body.style.overflow = stage === "gone" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [stage]);

  function open() {
    if (stage !== "closed") return;
    setStage("opening");
    window.setTimeout(() => setStage("gone"), 2300);
  }

  return (
    <AnimatePresence>
      {stage !== "gone" && (
        <motion.div
          key="envelope"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-paper px-4"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        >
          <Sprig className="sway pointer-events-none absolute -left-6 -top-4 w-44 opacity-80 sm:w-64" />
          <Sprig className="sway pointer-events-none absolute -bottom-4 -right-6 w-44 rotate-180 opacity-80 sm:w-64" />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: stage === "opening" ? 0 : 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-10 text-center"
          >
            <p className="eyebrow">You are cordially invited to the wedding of</p>
            <h1 className="script mt-3 text-5xl text-rose-deep sm:text-6xl">{names}</h1>
          </motion.div>

          {/* envelope */}
          <motion.button
            type="button"
            onClick={open}
            aria-label="Open the invitation"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: stage === "opening" ? 60 : 0 }}
            transition={{ duration: 0.9, delay: stage === "opening" ? 0.9 : 0.2 }}
            className="relative aspect-[3/2] w-[min(88vw,440px)] cursor-pointer [perspective:1200px]"
          >
            {/* back */}
            <div className="absolute inset-0 rounded-[3px] bg-[#f1dfdc] shadow-[0_30px_60px_-30px_rgba(120,70,75,0.45)]" />

            {/* letter */}
            <motion.div
              className="absolute inset-x-[6%] top-[8%] bottom-[8%] flex flex-col items-center justify-center rounded-[2px] border border-line bg-paper text-center"
              animate={stage === "opening" ? { y: "-62%" } : { y: 0 }}
              transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ zIndex: stage === "opening" ? 3 : 1 }}
            >
              <p className="eyebrow !text-[0.55rem]">Sunday · 31 · January · 2027</p>
              <p className="script mt-2 text-3xl text-rose-deep">{names}</p>
            </motion.div>

            {/* front pocket */}
            <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" style={{ zIndex: 2 }}>
              <path d="M0 0 L150 112 L300 0 V200 H0Z" fill="#f6e8e5" />
              <path d="M0 200 L150 100 L300 200" fill="none" stroke="#e5cfcb" strokeWidth={1} />
            </svg>

            {/* flap */}
            <motion.div
              className="absolute inset-x-0 top-0 h-[58%] origin-top"
              style={{ zIndex: stage === "opening" ? 0 : 4, transformStyle: "preserve-3d" }}
              animate={stage === "opening" ? { rotateX: 180 } : { rotateX: 0 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            >
              <svg viewBox="0 0 300 116" preserveAspectRatio="none" className="h-full w-full drop-shadow-[0_6px_6px_rgba(120,70,75,0.12)]">
                <path d="M0 0 H300 L150 116Z" fill="#efdad6" />
              </svg>
            </motion.div>

            {/* seal */}
            <motion.div
              className="absolute left-1/2 top-[56%] w-[30%] -translate-x-1/2 -translate-y-1/2"
              style={{ zIndex: 5 }}
              animate={stage === "opening" ? { scale: 0.6, opacity: 0 } : { scale: [1, 1.04, 1] }}
              transition={stage === "opening" ? { duration: 0.35 } : { duration: 2.4, repeat: Infinity }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/crest.webp" alt="" width={560} height={568} className="w-full drop-shadow-[0_8px_10px_rgba(90,30,40,0.35)]" />
            </motion.div>
          </motion.button>

          <motion.p
            className="eyebrow mt-10"
            animate={{ opacity: stage === "opening" ? 0 : [0.45, 1, 0.45] }}
            transition={{ duration: 2.6, repeat: stage === "opening" ? 0 : Infinity }}
          >
            Tap the seal to open
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
