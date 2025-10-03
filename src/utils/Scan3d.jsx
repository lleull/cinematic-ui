// components/SphereScan.jsx
import React, { useEffect, useRef } from "react";

const SphereScan = ({ containerId = "animation-0" }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const timeRef = useRef(0);
  const lastTimeRef = useRef(0);

  // Utility functions
  const easeInOutCubic = (t) => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };

  const getThemeColors = () => {
    // DEFINING EMERALD COLORS:
    // primary: Deep Emerald for the main dots
    // accent: Brighter Emerald for the scan line to make it stand out
    const EMERALD_PRIMARY = "#047857"; // Deep Emerald (Tailwind emerald-700)
    const EMERALD_ACCENT = "#34d399"; // Brighter Emerald (Tailwind emerald-400)

    return {
      primary: EMERALD_PRIMARY,
      accent: EMERALD_ACCENT,
    };
  };

  const hexToRgb = (hex) => {
    // Ensure hex starts with #
    if (hex.startsWith("#")) {
      return [
        parseInt(hex.slice(1, 3), 16),
        parseInt(hex.slice(3, 5), 16),
        parseInt(hex.slice(5, 7), 16),
      ];
    }
    // Fallback if hex is not valid
    const match = hex.match(/\d+/g);
    return match ? [parseInt(match[0]), parseInt(match[1]), parseInt(match[2])] : [255, 255, 255];
  };

  useEffect(() => {
    const CANVAS_WIDTH = 180;
    const CANVAS_HEIGHT = 180;
    const GLOBAL_SPEED = 1.5;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const centerX = CANVAS_WIDTH / 2;
    const centerY = CANVAS_HEIGHT / 2;
    const radius = CANVAS_WIDTH * 0.4;
    const numDots = 250;
    const dots = [];

    // Initialize dots for the sphere
    for (let i = 0; i < numDots; i++) {
      const theta = Math.acos(1 - 2 * (i / numDots));
      const phi = Math.sqrt(numDots * Math.PI) * theta;
      dots.push({
        x: radius * Math.sin(theta) * Math.cos(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(theta),
      });
    }

    const animate = (timestamp) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const deltaTime = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;
      timeRef.current += deltaTime * 0.0005 * GLOBAL_SPEED;

      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      const rotX = Math.sin(timeRef.current * 0.3) * 0.5;
      const rotY = timeRef.current * 0.5;
      const easedTime = easeInOutCubic((Math.sin(timeRef.current * 2.5) + 1) / 2);
      const scanLine = (easedTime * 2 - 1) * radius;
      const scanWidth = 25;
      // Get the hardcoded emerald colors
      const colors = getThemeColors();

      dots.forEach((dot) => {
        let { x, y, z } = dot;

        // 3D rotation
        const nX = x * Math.cos(rotY) - z * Math.sin(rotY);
        let nZ = x * Math.sin(rotY) + z * Math.cos(rotY);
        x = nX;
        z = nZ;

        const nY = y * Math.cos(rotX) - z * Math.sin(rotX);
        nZ = y * Math.sin(rotX) + z * Math.cos(rotX);
        y = nY;
        z = nZ;

        // Perspective scaling
        const scale = (z + radius * 1.5) / (radius * 2.5);
        const pX = centerX + x;
        const pY = centerY + y;

        // Scanning effect
        const distToScan = Math.abs(y - scanLine);
        const scanInfluence =
          distToScan < scanWidth ? Math.cos((distToScan / scanWidth) * (Math.PI / 2)) : 0;

        const size = Math.max(0, scale * 2.0 + scanInfluence * 2.5);
        const opacity = Math.max(0, scale * 0.6 + scanInfluence * 0.4);

        // Draw dot
        ctx.beginPath();
        ctx.arc(pX, pY, size, 0, Math.PI * 2);

        if (scanInfluence > 0.3) {
          // Use accent color for scanned dots (Brighter Emerald)
          const rgb = hexToRgb(colors.accent);
          ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${opacity})`;
        } else {
          // Use primary color for other dots (Deep Emerald)
          const rgb = hexToRgb(colors.primary);
          ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${opacity})`;
        }
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    // Cleanup function
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="animation-container" id={containerId}>
      {/* Removed the unnecessary style prop for color, as canvas drawing is controlled by JS fillStyle */}
      <canvas ref={canvasRef} width={180} height={180} style={{ display: "block" }} />
    </div>
  );
};

export default SphereScan;
