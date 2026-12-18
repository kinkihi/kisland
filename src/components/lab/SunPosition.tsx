import { useId, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export default function SunPosition() {
  const reduce = useReducedMotion();
  const azimuthId = useId();
  const elevationId = useId();
  const [azimuth, setAzimuth] = useState(140);
  const [elevation, setElevation] = useState(42);

  const sun = useMemo(() => {
    const elevRad = (elevation * Math.PI) / 180;
    const azRad = ((azimuth - 90) * Math.PI) / 180;
    const radius = 38;
    const x = 50 + Math.cos(azRad) * Math.cos(elevRad) * radius;
    const y = 52 - Math.sin(elevRad) * radius;
    const shadowLen = clamp(28 + (90 - elevation) * 0.55, 18, 70);
    const shadowAngle = azimuth + 180;
    const skyLight = clamp(0.25 + elevation / 120, 0.25, 0.95);
    return { x, y, shadowLen, shadowAngle, skyLight };
  }, [azimuth, elevation]);

  return (
    <div className="sun-lab">
      <div
        className="sun-lab__stage"
        style={{
          background: `radial-gradient(120% 90% at ${sun.x}% ${Math.max(sun.y - 10, 0)}%, rgba(255, 214, 150, ${0.35 * sun.skyLight}), transparent 42%), linear-gradient(180deg, rgba(160, 190, 220, ${0.55 * sun.skyLight}) 0%, #d7dde4 48%, #c4ccd4 100%)`,
        }}
      >
        <motion.div
          className="sun-lab__sun"
          animate={
            reduce
              ? { left: `${sun.x}%`, top: `${sun.y}%` }
              : { left: `${sun.x}%`, top: `${sun.y}%` }
          }
          transition={
            reduce
              ? { duration: 0 }
              : { type: 'spring', stiffness: 120, damping: 18 }
          }
          aria-hidden="true"
        />
        <div className="sun-lab__ground" aria-hidden="true">
          <div
            className="sun-lab__building"
            style={{
              boxShadow: `${Math.cos(((sun.shadowAngle - 90) * Math.PI) / 180) * sun.shadowLen * 0.35}px ${Math.sin(((sun.shadowAngle - 90) * Math.PI) / 180) * sun.shadowLen * 0.2 + 10}px ${12 + (90 - elevation) * 0.15}px rgba(16, 18, 24, ${0.18 + (90 - elevation) * 0.002})`,
            }}
          />
          <div
            className="sun-lab__shadow"
            style={{
              transform: `translateX(-50%) rotate(${sun.shadowAngle}deg) scaleY(${clamp(1.1 - elevation / 140, 0.35, 1)})`,
              opacity: clamp(0.55 - elevation / 200, 0.12, 0.55),
              height: `${sun.shadowLen}%`,
            }}
          />
        </div>
        <p className="sun-lab__readout" aria-live="polite">
          Azimuth {azimuth}° · Elevation {elevation}°
        </p>
      </div>

      <div className="sun-lab__controls">
        <label className="sun-lab__label" htmlFor={azimuthId}>
          方位角 Azimuth
          <span>{azimuth}°</span>
        </label>
        <input
          id={azimuthId}
          type="range"
          min={0}
          max={360}
          value={azimuth}
          onChange={(e) => setAzimuth(Number(e.target.value))}
        />

        <label className="sun-lab__label" htmlFor={elevationId}>
          高度角 Elevation
          <span>{elevation}°</span>
        </label>
        <input
          id={elevationId}
          type="range"
          min={2}
          max={88}
          value={elevation}
          onChange={(e) => setElevation(Number(e.target.value))}
        />
      </div>

      <style>{`
        .sun-lab {
          display: grid;
          gap: 1.5rem;
        }

        .sun-lab__stage {
          position: relative;
          overflow: hidden;
          min-height: min(62vh, 32rem);
          border: 1px solid color-mix(in oklab, #101218 10%, transparent);
        }

        .sun-lab__sun {
          position: absolute;
          width: clamp(2.2rem, 5vw, 3.2rem);
          aspect-ratio: 1;
          border-radius: 50%;
          background: radial-gradient(circle at 35% 30%, #fff6d8, #f0b54a 55%, #d8892a);
          transform: translate(-50%, -50%);
          box-shadow: 0 0 40px rgba(255, 200, 110, 0.45);
        }

        .sun-lab__ground {
          position: absolute;
          inset: auto 0 0 0;
          height: 38%;
          background: linear-gradient(180deg, #b7c0c8, #9aa5b0);
        }

        .sun-lab__building {
          position: absolute;
          left: 50%;
          bottom: 28%;
          width: min(18%, 5.5rem);
          height: 42%;
          transform: translateX(-50%);
          background: linear-gradient(180deg, #eceff3, #b8c0c9);
          border: 1px solid rgba(255, 255, 255, 0.35);
        }

        .sun-lab__shadow {
          position: absolute;
          left: 50%;
          bottom: 28%;
          width: min(10%, 2.8rem);
          transform-origin: top center;
          background: linear-gradient(180deg, rgba(16, 18, 24, 0.35), transparent);
          pointer-events: none;
        }

        .sun-lab__readout {
          position: absolute;
          top: 1rem;
          left: 1rem;
          margin: 0;
          font-size: 0.78rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: color-mix(in oklab, #101218 70%, transparent);
        }

        .sun-lab__controls {
          display: grid;
          gap: 0.85rem;
          max-width: 32rem;
        }

        .sun-lab__label {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          font-weight: 540;
        }

        .sun-lab__label span {
          font-variant-numeric: tabular-nums;
          color: #5a6370;
          font-weight: 500;
        }

        .sun-lab input[type='range'] {
          width: 100%;
          accent-color: #0d5c52;
        }

        @media (prefers-reduced-motion: reduce) {
          .sun-lab__sun {
            box-shadow: none;
          }
        }
      `}</style>
    </div>
  );
}
