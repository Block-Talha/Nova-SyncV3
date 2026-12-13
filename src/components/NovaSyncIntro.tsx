import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";

// Inline the local source at server render time, with no script download.
const bootstrap = readFileSync(join(process.cwd(), "src/components/nova-sync-intro.js"), "utf8");

// The initial circle has radius 59 / 472 of the resting logo width.
const firstFrame = `
  @media (prefers-reduced-motion: no-preference) {
    html::before {
      --dot-radius: min(3.9vw, 3.1875vh, max(28.75px, 2.5vmin));
      content: "";
      position: fixed;
      inset: 0;
      height: 100dvh;
      z-index: 9999;
      pointer-events: none;
      background: #000 radial-gradient(circle at center, #fff var(--dot-radius), #000 calc(var(--dot-radius) + .5px));
      animation: nova-intro-expire 0s 2300ms forwards;
    }
    @supports (height: 100dvh) {
      html::before { --dot-radius: min(3.9dvw, 3.1875dvh, max(28.75px, 2.5dvmin)); }
    }
  }
  @keyframes nova-intro-expire { to { visibility: hidden; } }
`;

export function IntroBootstrap() {
  return (
    <>
      <style id="nova-first-frame">{firstFrame}</style>
      <noscript><style>{"html::before{content:none!important}"}</style></noscript>
      <script dangerouslySetInnerHTML={{ __html: bootstrap }} />
    </>
  );
}

export default function NovaSyncIntro() {
  return createElement("nova-sync-intro", {
    "aria-hidden": "true",
    style: { position: "fixed", inset: 0, height: "100dvh", overflow: "hidden", pointerEvents: "none", zIndex: 9999 },
  });
}
