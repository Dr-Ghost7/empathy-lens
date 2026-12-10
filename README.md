# Empathy Lens

> **Live Demo:** [https://empathy-lens-pi.vercel.app/](https://empathy-lens-pi.vercel.app/)  
> **Status:** Work In Progress (WIP) — Interactive web simulator & Manifest V3 browser extension.

I built **Empathy Lens** as an interactive accessibility and usability simulator. Instead of only reading WCAG rules on paper, you can interact with flawed UI components—and test live websites in your browser—through sensory, motor, and situational lenses to see how everyday interfaces break down.

---

## Chrome Extension (`extension/`)

Test any live webpage (your product, Stripe, GitHub, etc.) under simulated conditions in real time:

![Empathy Lens Chrome extension running on stripe.com](./public/extension-demo.gif)

- **Color Vision Deficiencies (CVD):** SVG `feColorMatrix` transforms approximating Deuteranopia, Protanopia, Tritanopia, and Achromatopsia.
- **Visual Acuity & Field Loss:** CSS blur (low acuity / cataracts) and a cursor-tracking radial vignette (tunnel vision).
- **Motor Constraints:** Multi-harmonic pointer jitter via `requestAnimationFrame` (hand tremor) and pointer click suppression (keyboard-only navigation).
- **Situational & Cognitive:** 100,000 lux sunlight glare washout, 2,400ms Subway 2G latency simulation, and peripheral distraction overlays.
- **Floating HUD:** Lightweight status pill injected into the active tab for instant resets.

### Note on Scope & Approximations

The extension **simulates** conditions so developers and designers can experience interaction friction firsthand. It does not perform automated WCAG rule-checking the way tools like `axe-core` or Lighthouse do, and visual/motor overlays are technical approximations rather than substitutes for testing with real users and assistive technologies.

### Load Unpacked in Chrome / Edge (30 Seconds)

1. Open `chrome://extensions` (or `edge://extensions`) in your browser.
2. Turn on **Developer mode** in the top-right corner.
3. Click **Load unpacked** and select the `extension` folder from this repository.
4. Pin **Empathy Lens** to your toolbar and toggle any lens on a live site.

---

## Web Simulator (Next.js 16)

I built the web simulator with Next.js App Router, React, TypeScript, and Tailwind CSS to compare intentionally flawed UI patterns side by side with WCAG 2.2 compliant fixes across five scenarios:

1. **The Sunshine Checkout:** Contrast washouts under glare, missing `<label>` tags, and tiny hit targets.
2. **Flight Seat Picker:** Non-semantic `<div>` controls, stripped focus outlines, and un-trapped modal focus.
3. **Clinical Intake Form:** Validation relying solely on border color without icons, error copy, or `aria-describedby`.
4. **Donation Widget:** Cramped 2px spacing and small checkboxes under involuntary pointer tremor.
5. **Subway 2G & Stalls:** Missing disabled/loading states causing duplicate submissions on high-latency connections.

---

## Tech Stack

- **Extension:** Manifest V3, Web Accessible SVG Filters, Content Script Injection, `chrome.storage` API
- **Web App:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS
- **Standards Referenced:** WCAG 2.2 (Level A, AA, AAA), Microsoft Inclusive Design Toolkit

---

## Getting Started

### Local Development

```bash
git clone https://github.com/Dr-Ghost7/empathy-lens.git
cd empathy-lens
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

---

## License

MIT
