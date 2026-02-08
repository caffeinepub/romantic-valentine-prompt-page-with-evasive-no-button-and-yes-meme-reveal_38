# Specification

## Summary
**Goal:** Replace the current Valentine-only view with a single-page “Chocolate Day” surprise experience: an 8-slide, counter-driven slideshow with a romantic theme.

**Planned changes:**
- Create a new Chocolate Day single-page slideshow driven by one numeric state (slide index) that advances sequentially via button clicks.
- Implement Slide 1 with the exact welcome text and a “Start Surprise” button to advance to Slide 2.
- Implement Slides 2–7 with the exact provided text, a matching static image per slide, and a bottom “Next ➡️” button that advances one slide at a time.
- Implement Slide 8 with the exact final text and multiple heart icons, and hide the “Next ➡️” button on this slide.
- Apply a romantic UI theme across all slides (light pink/soft red background, large stylish message typography, consistent layout).
- Update the app entry to render the Chocolate Day page as the main view (single-page; no routing).
- Add the required slide images as static assets under `frontend/public/assets/generated` and reference them via `/assets/generated/...` paths (no backend fetching).

**User-visible outcome:** Users see a romantic Chocolate Day surprise slideshow on load and can progress through 8 slides in order by clicking the provided buttons, ending on a final “stay tuned” slide with hearts.
