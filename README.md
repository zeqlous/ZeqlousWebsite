# ZEQLOUS Portfolio

A high-performance, interactive portfolio built with **SvelteKit** and **Tailwind CSS**. This site features a modern bento-grid layout with physics-based motion and localized content. AI Disclosure At Bottom ⚠️. 
This project was made simply as a passion project and to have something presentable to friends or peers who would like to know more about me.

## Features

* **Physics-Based Interaction**: Custom `TiltCard` components using Svelte's `spring` motion for smooth, reactive grid elements.
* **Dynamic Branding**: A metallic "shining" header with a custom white backlight glow effect and localized slogan.
* **Custom Navigation**: A persistent header with a multi-language dropdown (EN, ES, PT) for international reach.
* **Visual Feedback**: A custom pink progress bar at the bottom of the screen that tracks scroll depth in real-time.
* **Optimized UI**: Zero-scrollbar interface designed for Chromium browsers to maximize immersion.

## Tech Stack

* **Framework**: [SvelteKit](https://kit.svelte.dev/)
* **Styling**: [Tailwind CSS](https://tailwindcss.com/)
* **Icons**: [Lucide Svelte](https://lucide.dev/guide/svelte)
* **Animation**: [Svelte Motion (Springs)](https://svelte.dev/docs/svelte-motion)
## Project Structure

* `src/components/layout/`: Contains modular bento boxes like `About.svelte`, `Works.svelte`, and `Contact.svelte`.
* `src/routes/+page.svelte`: The main grid orchestration layer handling mouse tracking and scroll logic.
* `src/app.css`: Global styles including custom scrollbar overrides and typography.

## Getting Started

1.  **Clone the repo**:
    ```bash
    git clone [https://github.com/zeqlous/ZeqlousWebsite.git](https://github.com/zeqlous/ZeqlousWebsite.git)
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run in development**:
    ```bash
    npm run dev
    ```

---
*Developed by ZEQLOUS with heavy use of Google Gemini (appx. 20% user-code, 80% AI) (assume I overestimated my contribution)*
*Less AI will be used throughout development as I learn Svelte*
