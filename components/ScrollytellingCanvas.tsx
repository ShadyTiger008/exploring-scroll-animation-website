"use client";

import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface ScrollytellingCanvasProps {
  frameCount: number;
  sequencePath: string; // e.g., "/sequence/ezgif-frame-"
  extension: string; // e.g., ".jpg"
}

export default function ScrollytellingCanvas({
  frameCount,
  sequencePath,
  extension,
}: ScrollytellingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const { scrollYProgress } = useScroll();

  // Load images
  useEffect(() => {
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      const promises: Promise<void>[] = [];

      for (let i = 1; i <= frameCount; i++) {
        const promise = new Promise<void>((resolve) => {
          const img = new Image();
          // Pad with zeros: 001, 002, ..., 120
          const frameNumber = i.toString().padStart(3, "0");
          img.src = `${sequencePath}${frameNumber}${extension}`;
          img.onload = () => {
            loadedImages[i - 1] = img;
            resolve();
          };
          img.onerror = () => {
            console.error(`Failed to load image ${i}`);
            resolve(); // Resolve anyway to avoid hanging
          };
        });
        promises.push(promise);
      }

      await Promise.all(promises);
      setImages(loadedImages);
      setImagesLoaded(true);
    };

    loadImages();
  }, [frameCount, sequencePath, extension]);

  // Map scroll to frame index
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

  // Draw frame on canvas
  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { 
      alpha: false,
      desynchronized: true,
    });
    const image = images[index];

    if (context && canvas && image) {
      // Enable high-quality image rendering
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      
      // Clear canvas
      context.clearRect(0, 0, canvas.width, canvas.height);

      // Calculate aspect ratios for cover-style rendering
      const canvasAspect = canvas.width / canvas.height;
      const imageAspect = image.width / image.height;

      let drawWidth, drawHeight, offsetX, offsetY;

      if (canvasAspect > imageAspect) {
        // Canvas is wider than image -> fit width
        drawWidth = canvas.width;
        drawHeight = canvas.width / imageAspect;
        offsetX = 0;
        offsetY = (canvas.height - drawHeight) / 2;
      } else {
        // Canvas is taller than image -> fit height
        drawHeight = canvas.height;
        drawWidth = canvas.height * imageAspect;
        offsetY = 0;
        offsetX = (canvas.width - drawWidth) / 2;
      }

      context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
    }
  };

  // React to scroll changes
  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (imagesLoaded) {
      const index = Math.round(latest);
      requestAnimationFrame(() => renderFrame(index));
    }
  });

  // Initial draw and resize handler
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        const dpr = window.devicePixelRatio || 1;
        const rect = canvasRef.current.getBoundingClientRect();
        
        // Set actual size in memory (scaled for retina)
        canvasRef.current.width = rect.width * dpr;
        canvasRef.current.height = rect.height * dpr;
        
        // Scale back down with CSS
        canvasRef.current.style.width = `${rect.width}px`;
        canvasRef.current.style.height = `${rect.height}px`;
        
        // Redraw current frame
        const currentFrame = Math.round(frameIndex.get());
        if (imagesLoaded) {
          renderFrame(currentFrame);
        }
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Initial resize

    return () => window.removeEventListener("resize", handleResize);
  }, [imagesLoaded]); // Re-run when images are loaded to draw first frame

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full object-cover z-0 pointer-events-none"
    />
  );
}
