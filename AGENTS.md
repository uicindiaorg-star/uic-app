<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# UIC Design System: The Digital Curator Guidelines

### 🏛️ Creative North Star
Every interface MUST feel like a gallery wall. Prioritize **Prestige** over "clicks". Use intentional asymmetry and extreme negative space to justify the existence of content.

### 🎨 Visual Identity
- **Palette**: Use `#080808` (Void) for backgrounds. Use `#C6A96B` (Gold) for accents. Use porcelain tones for text.
- **Materiality**: Always apply a subtle noise/grain texture (0.05 opacity) and glass-reflection effects on imagery to simulate physical depth.
- **No-Line Rule**: Strictly avoid 1px solid borders for sectioning. Define boundaries through tonal background shifts (e.g. Surface vs Surface-Dim).

### 📐 Spatial Architecture
- **Fluid Spacing**: Use `clamp()` for all margins/paddings. 
- **The Huge Rule**: Use generous vertical gaps (up to 256px/20vw) between distinct thoughts to ensure an editorial flow.

### ✍️ Typography
- **Display**: Use **Newsreader** for headlines. Always use lighter weights (200-300) and italics for a high-end editorial feel.
- **Body**: Use **Inter** for all UI and readable content, maintaining a high line-height (1.8).

### 🤚 Interaction Physics
- **Easing**: Strictly use `cubic-bezier(0.16, 1, 0.3, 1)` for all transitions.
- **Cursors**: Implement/maintain the magnetic dot-and-ring cursor for desktop.
- **Touch**: Ensure touch targets are generous and interactions feel "heavy" yet smooth.

### 🛠️ Technical Stack
- **Framework**: Next.js 16 (App Router).
- **Styling**: Tailwind 4 + Vanilla CSS Variables.
- **Motion**: Framer Motion 12.
