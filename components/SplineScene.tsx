"use client";

/**
 * Drop-in slot for a real Spline 3D scene.
 *
 * To wire up an actual Spline export:
 *   1. npm install already includes @splinetool/react-spline
 *   2. Uncomment the Spline import + <Spline/> block below
 *   3. Replace SPLINE_SCENE_URL with your published .splinecode URL
 *
 * Until then, this renders a lightweight animated wireframe orb built in
 * CSS + Framer Motion, sized and positioned to match where the 3D object
 * will sit, so swapping it in later is a one-line change.
 */

import Spline from "@splinetool/react-spline";
const SPLINE_SCENE_URL = "https://prod.spline.design/Lazf0Jgsof5jdEbi/scene.splinecode";


export default function SplineScene() {
  return (
    <div className="relative h-full w-full">
      {/* Real Spline embed — uncomment once you have a scene URL */}
      <Spline scene={SPLINE_SCENE_URL} className="h-full w-full" />
      
      
    </div>
  );
}
