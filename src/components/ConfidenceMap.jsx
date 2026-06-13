import React, { useEffect, useState } from 'react';

export function ConfidenceMap({ confidence }) {
  const [animatedConf, setAnimatedConf] = useState({
    recall: 0,
    concept: 0,
    application: 0,
    edgeCases: 0
  });

  // Smooth animation trigger on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedConf(confidence || { recall: 80, concept: 60, application: 40, edgeCases: 20 });
    }, 100);
    return () => clearTimeout(timer);
  }, [confidence]);

  const width = 300;
  const height = 300;
  const cx = width / 2;
  const cy = height / 2;
  const maxRadius = 100;

  // 4 Axes: Recall (Top), Concept (Right), Application (Bottom), Edge Cases (Left)
  const getCoordinates = (value, axisIndex) => {
    const radius = (value / 100) * maxRadius;
    switch (axisIndex) {
      case 0: // Top (Recall)
        return { x: cx, y: cy - radius };
      case 1: // Right (Concept)
        return { x: cx + radius, y: cy };
      case 2: // Bottom (Application)
        return { x: cx, y: cy + radius };
      case 3: // Left (Edge Cases)
        return { x: cx - radius, y: cy };
      default:
        return { x: cx, y: cy };
    }
  };

  // Build the polygon points path
  const p0 = getCoordinates(animatedConf.recall, 0);
  const p1 = getCoordinates(animatedConf.concept, 1);
  const p2 = getCoordinates(animatedConf.application, 2);
  const p3 = getCoordinates(animatedConf.edgeCases, 3);
  
  const polygonPoints = `${p0.x},${p0.y} ${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`;

  // Grid sizes
  const gridRadii = [25, 50, 75, 100];

  return (
    <div className="radar-chart-container">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Outer Circular Glow Backing */}
        <circle cx={cx} cy={cy} r={maxRadius} fill="none" stroke="rgba(201, 168, 76, 0.03)" strokeWidth="4" />

        {/* Concentric Grid lines */}
        {gridRadii.map((r, i) => (
          <polygon
            key={i}
            points={`${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`}
            fill="none"
            className="radar-grid-line"
          />
        ))}

        {/* Axis lines */}
        <line x1={cx} y1={cy - maxRadius} x2={cx} y2={cy + maxRadius} className="radar-axis-line" />
        <line x1={cx - maxRadius} y1={cy} x2={cx + maxRadius} y2={cy} className="radar-axis-line" />

        {/* Confidence Data Polygon */}
        <polygon points={polygonPoints} className="radar-poly-shaky" style={{ transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)' }} />

        {/* Vertices/Points */}
        <circle cx={p0.x} cy={p0.y} r="4" className="radar-point shaky" />
        <circle cx={p1.x} cy={p1.y} r="4" className="radar-point shaky" />
        <circle cx={p2.x} cy={p2.y} r="4" className="radar-point shaky" />
        <circle cx={p3.x} cy={p3.y} r="4" className="radar-point shaky" />

        {/* Labels */}
        <text x={cx} y={cy - maxRadius - 12} className="radar-label" textAnchor="middle">RECALL</text>
        <text x={cx + maxRadius + 28} y={cy + 4} className="radar-label" textAnchor="start">CONCEPT</text>
        <text x={cx} y={cy + maxRadius + 20} className="radar-label" textAnchor="middle">APPLICATION</text>
        <text x={cx - maxRadius - 28} y={cy + 4} className="radar-label" textAnchor="end">EDGE CASES</text>
      </svg>
    </div>
  );
}
