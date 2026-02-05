<script>
  import { spring } from 'svelte/motion';

  // This creates a "physics-based" spring for smooth motion
  let rotateX = spring(0, { stiffness: 0.1, damping: 0.25 });
  let rotateY = spring(0, { stiffness: 0.1, damping: 0.25 });

  function handleMouseMove(e) {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    
    // Calculate mouse position relative to center of card
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Set rotation (divide by 15 or 20 to keep it subtle)
    rotateX.set((y - centerY) / -15);
    rotateY.set((x - centerX) / 15);
  }

  function resetStyles() {
    rotateX.set(0);
    rotateY.set(0);
  }
</script>

<div class="perspective-1000 w-full h-full">
  <section
    aria-label="Interactive Card"
    on:mousemove={handleMouseMove}
    on:mouseleave={resetStyles}
    style="transform: rotateX({$rotateX}deg) rotateY({$rotateY}deg);"
    class="group w-full h-full p-8 bg-zinc-900/50 border border-zinc-800 rounded-4xl relative transition-shadow duration-500 hover:shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)] overflow-hidden"
  >

  <div class="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
       style="background: radial-gradient(400px circle at var(--x) var(--y), rgba(255,255,255,0.1), transparent 40%);">
  </div>

  <div class="relative z-20 h-full w-full">
    <slot />
  </div>

  </section>
</div>

<style>
  .perspective-1000 {
    perspective: 1000px;
  }
  section {
    transform-style: preserve-3d;
    will-change: transform;
  }
</style>