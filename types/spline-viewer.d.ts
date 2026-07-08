// Ambient type for Spline's <spline-viewer> custom element (loaded at
// runtime from their CDN script — see components/SplineScene.tsx).
// React 19 exposes the JSX namespace via the "react" module rather than
// the old global JSX namespace, so it must be augmented there.
import "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "spline-viewer": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & { url?: string },
        HTMLElement
      >;
    }
  }
}
