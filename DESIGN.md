# UIC Design System: The Digital Curator

## 🏛️ Overview & Creative North Star
The Creative North Star for the UIC Design System is **"The Digital Curator."**

Unlike standard digital products that optimize for "clicks per square inch," this system optimizes for **prestige and focus**. It is an editorial-first framework that treats the browser viewport like a gallery wall. We achieve a premium feel by rejecting the "template" look. This means embracing intentional asymmetry, utilizing extreme negative space, and allowing typography to act as a structural element rather than just information.

> [!IMPORTANT]
> We do not fill space; we justify its existence.

---

## 🎨 Colors & Tonal Depth
The palette is rooted in a **"Deep Black"** ethos, but luxury is found in the nuances of shadow and light. We move beyond flat black by using a sophisticated hierarchy of dark tones.

### The Palette
| Name | Hex | Usage |
| :--- | :--- | :--- |
| **Surface** | `#131313` | Foundational gallery wall |
| **Primary Accent** | `#C6A96B` | Gold leaf: used sparingly and intentionally |
| **On-Surface** | `#F5F5F5` | Soft Porcelain: High contrast without clinical harshness |

### The "No-Line" Rule
**Explicit Instruction:** Prohibit the use of 1px solid borders for sectioning or containment. Boundaries must be defined through:
1.  **Tonal Background Shifts:** Transitioning between surface tiers (e.g. Surface to Surface-Container-Low).
2.  **Negative Space:** Using a massive padding scale (120px–256px) to signal narrative breaks.

---

## ✍️ Typography: The Editorial Voice
Typography is the primary vehicle for the brand’s authority. We pair the intellectual rigor of a serif with the functional precision of a sans-serif.

*   **Display & Headlines (Newsreader):** Our "Art Pieces." Use generous line-height (1.2–1.4) and lighter weights (200-300) to allow letterforms to breathe.
*   **Body & UI (Inter):** The "Curator’s Notes." Used for high-performance readability. `body-lg` (1rem) is standard.
*   **Labels (Inter All-Caps):** Increased letter-spacing (0.05rem) to evoke the feeling of a museum plaque.

---

## 📐 Spatial Architecture & Depth
In this system, "Elevation" is a measure of tonal contrast, not drop-shadow intensity.

*   **Layering Principle:** Stacking surface tiers (lowest to highest) creates depth architectural in nature.
*   **Whisper Shadows:** Large, diffused shadows (`rgba(0, 0, 0, 0.4)`) used sparingly for floating elements.
*   **Glassmorphism Rule:** Navigation and floating menus use 60% opacity with `20px` backdrop-blur to maintain local context.
*   **Sharp Edges:** 0px radius scale. Luxury is found in the precision of a hard, geometric corner.

---

## 🛠️ Components

### Buttons
*   **Primary:** Solid Gold (`#C6A96B`) with Porcelain text. Sharp edges. High padding.
*   **Secondary:** Ghost-border (outline-variant) or simple underline.

### Input Fields
*   Minimalist underline-only style. No containing boxes.
*   Focus state transitions from grey to gold with a subtle glow.

### Cards
*   **Zero Dividers:** Use vertical white space (24px+) instead of lines.
*   **Interaction:** Subtle background shift or scale-up (300ms) to feel deliberate and expensive.

---

## ✅ Checklist
- [ ] Is there enough negative space? 
- [ ] Are all borders removed in favor of tonal shifts?
- [ ] Does the Newsreader font have room to breathe?
- [ ] is the Gold accent used only for critical paths?
