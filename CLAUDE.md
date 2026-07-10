# Claude Code Project Instructions

You are building Dylan's personal homepage website.

Before implementation, read:

- `README.md`
- `docs/site-brief.md`
- `docs/design-references.md`
- `docs/material-prep-checklist.md`
- `docs/claude-code-tooling-recommendations.md`

Primary design direction: Dylan Multi-Persona Interface.

This is not a generic portfolio or resume page. The site should be built around multiple visual/persona versions of Dylan:

- Real Dylan
- AI Creator Dylan
- Code / Agent Dylan
- Brand Strategist Dylan
- Cyber / Game Dylan

The first screen should feel like a premium persona / ability switcher. A large Dylan figure sits in the center, inspired by `assets/reference-images/网页截图参考 3.png`. Mouse wheel, touchpad, buttons, or indicators switch between personas. The character visual, background, labels, keywords, and UI accents transition together.

Core identity:

- Dylan Deng / 邓磊
- Brand Marketing x IP Content x Social Media x AI Creative
- Personal AI creator IP built around self-appearance, AI visual creativity, emotional IP scenes, practical AI workflows, and Agent-assisted content systems.

Implementation preference:

- Vite + React + TypeScript
- Tailwind CSS
- Framer Motion
- lucide-react
- Lenis optional
- Three.js only if lightweight and performant

Do not make a generic resume page. Do not start from a normal hero + card grid. Build the persona switcher first, then the persona archive sections, works gallery, experience matrix, and contact portal.

Recommended tooling order:

1. Browser / Playwright for visual verification.
2. Figma MCP / Figma Dev Mode when a Figma design is available.
3. Git / GitHub for version checkpoints.
4. Asset processing for images, video covers, and optimized formats.
5. Framer Motion first, GSAP only if needed.
6. Lightweight Three.js / WebGL only if it improves the immersive stage without hurting performance.
