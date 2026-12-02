import React, { useState, useEffect } from 'react';
import ReactWaterWave from 'react-water-wave';

const WaterWave = ReactWaterWave.default || ReactWaterWave;

/**
 * WaterRippleBackground
 * 
 * A premium, interactive WebGL-based liquid ripple effect for background images.
 * Uses real GPU/WebGL displacement physics (Navier-Stokes wave equations).
 * 
 * Features:
 * - Mouse movement / touch generates smooth ripples.
 * - Clicks generate larger splash ripples.
 * - Realistic damping, refraction, and overlapping waves.
 * - Graceful degradation for prefers-reduced-motion.
 */
export default function WaterRippleBackground({
  imageUrl,
  children,
  dropRadius = 15,
  perturbance = 0.02,
  resolution = 256,
  interactive = true,
  className = "",
  style = {}
}) {
  const [useStaticFallback, setUseStaticFallback] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseQuery = window.matchMedia('(pointer: coarse)');
    const updateFallback = () => {
      setUseStaticFallback(motionQuery.matches || coarseQuery.matches || window.innerWidth < 768);
    };
    updateFallback();

    motionQuery.addEventListener('change', updateFallback);
    coarseQuery.addEventListener('change', updateFallback);
    window.addEventListener('resize', updateFallback);
    return () => {
      motionQuery.removeEventListener('change', updateFallback);
      coarseQuery.removeEventListener('change', updateFallback);
      window.removeEventListener('resize', updateFallback);
    };
  }, []);

  if (useStaticFallback) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden ${className}`}
        style={style}
      >
        <img
          src={imageUrl}
          alt=""
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          loading="eager"
        />
        {children && children()}
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`} style={style}>
      <img
        src={imageUrl}
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        loading="eager"
      />
      <WaterWave
        imageUrl={imageUrl}
        dropRadius={dropRadius}
        perturbance={perturbance}
        resolution={resolution}
        interactive={interactive}
        style={{ position: 'relative', width: '100%', height: '100%', backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        {(methods) => (
          <div className="absolute inset-0 pointer-events-none">
            {children ? children(methods) : null}
          </div>
        )}
      </WaterWave>
    </div>
  );
}
