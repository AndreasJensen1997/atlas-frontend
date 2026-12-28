// ===== IMPORTS =====
import "./Skeleton.css";

// ===== SKELETON =====

// A grey block. Give it the size of what it stands in for.
export function Skeleton({ width, height, radius, className = "" }) {
  return (
    <span
      className={`skeleton ${className}`}
      style={{ width, height, borderRadius: radius }}
      aria-hidden="true"
    />
  );
}

// ===== SKELETON TEXT =====
export function SkeletonText({ lines = 3, lastWidth = "60%" }) {
  return (
    <div className="skeleton-text" aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} height="0.9rem" width={i === lines - 1 ? lastWidth : "100%"} />
      ))}
    </div>
  );
}
