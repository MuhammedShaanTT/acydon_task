# Frontend Challenge - Decisions

## Track Chosen: Part 2 (The Premium Home Page)
**Product:** Shopverse (Repositioned as a Premium Headless Commerce SaaS)

---

### 1. Why this strategy over the obvious alternative you rejected?
*(Note: Since Question 1 mentions "ingestion strategy" which applies to Part 1, I am answering this in the context of my design/tech strategy for Part 2.)*

The obvious alternative for a home page redesign would be to build a standard, static React page with TailwindCSS or Bootstrap. I rejected that in favor of using **Framer Motion** for micro-interactions and **Recharts** to build an interactive, data-driven "Product Demo" section. A premium Product Hunt launch needs to show *how* the product feels, not just describe it. By embedding a live-looking dashboard mockup directly into the hero flow, users immediately grasp the value proposition (a high-performance commerce engine) without needing to create an account. Additionally, I opted for raw CSS variables for the dark/light mode toggle to ensure zero-flicker theme switching and a perfectly cohesive aesthetic out-of-the-box.

### 2. One trade-off you made under the time limit, and what you’d do with a real week.
**Trade-off:** The dashboard mockup is currently using static mock data array and basic area charts. 
**With a real week:** I would connect this mock dashboard to real WebSocket endpoints to show live, streaming data (e.g., simulating global checkout events happening in real-time). I would also implement full 3D scroll-jacking using React Three Fiber to showcase the "infinite scale" concept visually, similar to how Stripe or Vercel present their infrastructure.

### 3. Where did you use AI tools, and what did you personally verify or change afterward?
AI tools were used to rapidly scaffold the boilerplate React components (like the layout structure for the Recharts implementation) and to generate the initial draft of the CSS variables for the pristine dark mode color palette.
**What I personally verified and changed:**
- I manually fine-tuned the Framer Motion animation curves (`easeOut`, `duration`, `stagger`) to ensure the motion felt premium and snappy rather than sluggish.
- I refactored the Recharts `Tooltip` and `CartesianGrid` configurations to strip away default styling and ensure they inherited the custom CSS variables for a seamless dark/light mode integration.
- I personally wrote the logic for the Konami Code easter egg and verified it correctly triggered the visual Easter egg state without interfering with regular page navigation.

---
*Bonus:* Try the Konami Code on the Home Page! (↑ ↑ ↓ ↓ ← → ← → B A)
