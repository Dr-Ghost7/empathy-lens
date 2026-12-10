import { LensId, LensInfo } from '@/types';

export const LENSES: Record<LensId, LensInfo> = {
  deuteranopia: {
    id: 'deuteranopia',
    name: 'Deuteranopia',
    category: 'visual',
    tagline: 'Green-blind color vision deficiency (missing M-cones)',
    description:
      'Caused by absent M-cone photoreceptors. Greens, reds, and browns merge into muted yellowish-khaki tones. Red error states and green success states become indistinguishable without supplemental icons or text.',
    prevalence: '~1% of males (green-blind); ~6% combined with deuteranomaly (green-weak)',
    impairmentType: 'permanent',
    engineeringRule:
      'Never rely on color alone to convey state. Pair color changes with icons and explicit text (WCAG 1.4.1).',
    wcagCriteria: [
      { id: '1.4.1', name: 'Use of Color', level: 'A' },
      { id: '1.4.3', name: 'Contrast (Minimum)', level: 'AA' },
    ],
    technicalMechanism: 'SVG feColorMatrix color transformation simulating missing M-cone photoreceptors.',
    badgeColor: 'emerald',
  },
  protanopia: {
    id: 'protanopia',
    name: 'Protanopia',
    category: 'visual',
    tagline: 'Red-blind color vision deficiency (missing L-cones)',
    description:
      'Caused by the total absence of L-cone photoreceptors. Red colors appear dark brown or charcoal, and spectral sensitivity to long wavelengths is compressed. Red text on black or dark gray backgrounds becomes virtually unreadable.',
    prevalence: '~1% of males, ~0.02% of females',
    impairmentType: 'permanent',
    engineeringRule:
      'Never rely on color alone to convey state. Pair red warnings with icons, text, and high luminance contrast (WCAG 1.4.1, 1.4.3).',
    wcagCriteria: [
      { id: '1.4.1', name: 'Use of Color', level: 'A' },
      { id: '1.4.3', name: 'Contrast (Minimum)', level: 'AA' },
    ],
    technicalMechanism: 'SVG feColorMatrix projecting the RGB color cube onto the deuteran/protan confusion line.',
    badgeColor: 'rose',
  },
  tritanopia: {
    id: 'tritanopia',
    name: 'Tritanopia',
    category: 'visual',
    tagline: 'Blue-yellow color deficiency',
    description:
      'A rare condition where S-cones are missing or dysfunctional. Blue appears greenish and yellow appears violet or light grey. Primary action buttons relying on high-saturation blue can lose contextual prominence.',
    prevalence: '<0.01% of population',
    impairmentType: 'permanent',
    engineeringRule:
      'Pair color cues with clear labels, underlines, and non-color indicators so links and controls stay distinct (WCAG 1.4.1, 1.4.11).',
    wcagCriteria: [
      { id: '1.4.1', name: 'Use of Color', level: 'A' },
      { id: '1.4.11', name: 'Non-text Contrast', level: 'AA' },
    ],
    technicalMechanism: 'SVG feColorMatrix computing trichromatic mapping without short-wavelength sensitivity.',
    badgeColor: 'amber',
  },
  achromatopsia: {
    id: 'achromatopsia',
    name: 'Achromatopsia',
    category: 'visual',
    tagline: 'Complete monochromatic vision (Rod Monochromacy)',
    description:
      'Total inability to perceive color; vision is mediated solely by retinal rods. The entire UI is rendered strictly in grayscale luminance values. Highlights, tags, badges, and status colors must rely exclusively on luminance contrast and iconography.',
    prevalence: '~1 in 30,000 individuals',
    impairmentType: 'permanent',
    engineeringRule:
      'Preview interfaces in grayscale and verify luminance contrast (4.5:1 AA / 7:1 AAA) along with distinct shape and text cues.',
    wcagCriteria: [
      { id: '1.4.1', name: 'Use of Color', level: 'A' },
      { id: '1.4.3', name: 'Contrast (Minimum)', level: 'AA' },
      { id: '1.4.6', name: 'Contrast (Enhanced)', level: 'AAA' },
    ],
    technicalMechanism: 'Standard Rec. 601 luma matrix transform (0.299R + 0.587G + 0.114B).',
    badgeColor: 'zinc',
  },
  blur: {
    id: 'blur',
    name: 'Low Acuity / Cataracts',
    category: 'visual',
    tagline: 'Uncorrected refractive error, cataracts, or corneal clouding',
    description:
      'Simulates degraded visual sharpness. Fine lines, hairline borders, ultra-thin font weights, and low-contrast grey-on-white text turn into an illegible haze. Bold typography, clear hierarchy, and prominent borders maintain legibility.',
    prevalence: 'At least 2.2 billion globally with near or distance vision impairment',
    impairmentType: 'permanent',
    engineeringRule:
      'Use generous body text, avoid ultra-thin font weights, and support zoom/text spacing without clipping (WCAG 1.4.4, 1.4.12).',
    wcagCriteria: [
      { id: '1.4.3', name: 'Contrast (Minimum)', level: 'AA' },
      { id: '1.4.4', name: 'Resize Text', level: 'AA' },
      { id: '1.4.12', name: 'Text Spacing', level: 'AA' },
    ],
    technicalMechanism: 'CSS backdrop-filter blur and spread convolution simulation.',
    badgeColor: 'cyan',
  },
  tunnel: {
    id: 'tunnel',
    name: 'Tunnel Vision',
    category: 'visual',
    tagline: 'Peripheral field loss (Glaucoma, Retinitis Pigmentosa)',
    description:
      'Only the central 15-20 degrees of visual field remain intact. Users cannot perceive content outside the focal aperture without extensive panning. Wide-spread layouts with error messages placed far from inputs become virtually invisible.',
    prevalence: '~80 million people affected by glaucoma worldwide',
    impairmentType: 'permanent',
    engineeringRule:
      'Keep errors, validation hints, and feedback directly next to the input or action they belong to (WCAG 3.3.1, 3.3.2).',
    wcagCriteria: [
      { id: '3.3.1', name: 'Error Identification', level: 'A' },
      { id: '3.3.2', name: 'Labels or Instructions', level: 'A' },
      { id: '1.3.2', name: 'Meaningful Sequence', level: 'A' },
    ],
    technicalMechanism: 'Dynamic SVG radial-gradient vignette following mouse coordinates.',
    badgeColor: 'purple',
  },
  sunlight: {
    id: 'sunlight',
    name: 'Bright Sun Glare',
    category: 'situational',
    tagline: 'Mobile phone outdoors in direct sunlight (100,000+ lux)',
    description:
      'A situational impairment experienced by everyone. Screen surface reflectivity washes out contrast, blacks become milky grey, and fine UI elements disappear under daylight scattering. Enhanced contrast ratios (WCAG AAA) hold up best here.',
    prevalence: 'Universal situational condition (all mobile users)',
    impairmentType: 'situational',
    engineeringRule:
      'Maintain at least 4.5:1 text contrast (7:1 AAA for outdoor legibility) and avoid faint input borders or placeholder-only labels.',
    wcagCriteria: [
      { id: '1.4.3', name: 'Contrast (Minimum)', level: 'AA' },
      { id: '1.4.6', name: 'Contrast (Enhanced)', level: 'AAA' },
      { id: '1.4.11', name: 'Non-text Contrast', level: 'AA' },
    ],
    technicalMechanism: 'High-ambient luminance washout overlay with screen reflection artifacts.',
    badgeColor: 'yellow',
  },
  tremor: {
    id: 'tremor',
    name: 'Hand Tremor / Parkinson\'s',
    category: 'motor',
    tagline: 'Involuntary rhythmic oscillation and reduced fine motor accuracy',
    description:
      'Caused by Parkinson’s disease, essential tremor, arthritis, or physical fatigue. Moving a pointer to a tiny 16x16px click target or keeping the mouse stationary for a click becomes frustrating. Generous targets and spacing prevent mis-clicks.',
    prevalence: 'Over 10 million living with Parkinson’s; ~1–5% of adults with essential tremor',
    impairmentType: 'permanent',
    engineeringRule:
      'WCAG 2.2 AA requires targets of at least 24×24px (2.5.8); 44×44px with generous spacing is the enhanced AAA size (2.5.5) recommended for motor impairments.',
    wcagCriteria: [
      { id: '2.5.8', name: 'Target Size (Minimum)', level: 'AA' },
      { id: '2.5.5', name: 'Target Size (Enhanced)', level: 'AAA' },
      { id: '2.5.1', name: 'Pointer Gestures', level: 'A' },
    ],
    technicalMechanism: 'Synthetic pointer noise injection via requestAnimationFrame coordinate jitter.',
    badgeColor: 'red',
  },
  keyboard_only: {
    id: 'keyboard_only',
    name: 'Keyboard Only (No Pointer)',
    category: 'motor',
    tagline: 'Mobility impairment, broken trackpad, or screen reader navigation',
    description:
      'Users navigating strictly through Tab, Shift+Tab, Enter, Space, and Arrow keys. If an interactive element is a <div> instead of a <button>, or if the designer removed outlines with outline:none, the interface is completely unusable.',
    prevalence: 'Essential for blind users, power users, and those with motor disabilities',
    impairmentType: 'permanent',
    engineeringRule:
      'Use semantic <button> and <a> elements, trap modal focus cleanly, and never use outline: none without a visible :focus-visible ring.',
    wcagCriteria: [
      { id: '2.1.1', name: 'Keyboard', level: 'A' },
      { id: '2.1.2', name: 'No Keyboard Trap', level: 'A' },
      { id: '2.4.7', name: 'Focus Visible', level: 'AA' },
      { id: '2.4.3', name: 'Focus Order', level: 'A' },
    ],
    technicalMechanism: 'Suppression of mouse click handlers within the test viewport; focus outline validation.',
    badgeColor: 'indigo',
  },
  slow_network: {
    id: 'slow_network',
    name: 'Subway 2G / Throttled',
    category: 'situational',
    tagline: 'High packet latency (2000ms+ round-trip) and intermittent drops',
    description:
      'When riding a train through a tunnel or in rural low-bandwidth areas. Buttons clicked without immediate loading feedback cause frantic multiple submissions. Optimistic UI, disabled submitting states, and clear skeletons are essential.',
    prevalence: 'Every mobile user in congested networks or rural zones',
    impairmentType: 'situational',
    engineeringRule:
      'Show clear loading states, disable submit buttons immediately after click, and prevent duplicate submissions.',
    wcagCriteria: [
      { id: '2.2.1', name: 'Timing Adjustable', level: 'A' },
      { id: '4.1.3', name: 'Status Messages', level: 'AA' },
    ],
    technicalMechanism: 'Artificial asynchronous execution delay injection with synthetic failure simulation.',
    badgeColor: 'blue',
  },
  distraction: {
    id: 'distraction',
    name: 'Cognitive Overload / ADHD',
    category: 'cognitive',
    tagline: 'Sensory distractions, divided attention, and short-term memory limits',
    description:
      'Living with ADHD, executive dysfunction, or navigating in a chaotic environment. Complex forms with scattered visual hierarchy, flashing badges, and ambiguous instructions cause abandonment. Clean, sequential steps reduce cognitive load.',
    prevalence: '~5–7% of children and ~2.5–3.4% of adults globally (ADHD)',
    impairmentType: 'permanent',
    engineeringRule:
      'Use one clear step at a time, keep instructions concise, and avoid flashing or auto-moving content (WCAG 2.2.2).',
    wcagCriteria: [
      { id: '2.2.2', name: 'Pause, Stop, Hide', level: 'A' },
      { id: '3.3.2', name: 'Labels or Instructions', level: 'A' },
      { id: '1.4.2', name: 'Audio Control', level: 'A' },
    ],
    technicalMechanism: 'Dynamic peripheral visual noise and simulated cognitive interruptions.',
    badgeColor: 'violet',
  },
};

export const LENS_LIST = Object.values(LENSES);
