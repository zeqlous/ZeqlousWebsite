<script>
  import TiltCard from '../components/layout/TiltCard.svelte';
  import About from '../components/layout/About.svelte';
  import Aspirations from '../components/layout/Aspirations.svelte';
  import Contact from '../components/layout/Contact.svelte';
  import Hobbies from '../components/layout/Hobbies.svelte';
  import Job from '../components/layout/Job.svelte';
  import MainGames from '../components/layout/MainGames.svelte';
  import Skills from '../components/layout/Skills.svelte';
  import Works from '../components/layout/Works.svelte';

  import { onMount } from 'svelte';
  import { spring } from 'svelte/motion';
  import { browser } from '$app/environment';

  let scrollPercentage = spring(0, {
    stiffness: 0.1,
    damping: 0.25
  });

  let mouseX = 0;
  let mouseY = 0;   

  onMount(() => {
    const updateScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      scrollPercentage.set(scrolled);
    };

    window.addEventListener('scroll', updateScroll);
    return () => window.removeEventListener('scroll', updateScroll);
  });

  function handleMouseMove(e) {
    if (!e.currentTarget) return;
    const { clientX, clientY, currentTarget } = e;
    const { left, top } = currentTarget.getBoundingClientRect();    
    //pos relative to container
    mouseX = clientX - left;
    mouseY = clientY - top;
  }
</script>

<svelte:head>
    <title>ZEQLOUS | Portfolio</title>
    <meta name="description" content="Portfolio for Zeqlous, website showcase" />
    <link rel="icon" href="/ZeqlousPFP.ico" />
</svelte:head>

<main
  on:mousemove={handleMouseMove}
  class="relative min-h-screen bg-zinc-950 p-8 overflow-hidden"
  style="--x: {mouseX || 0}px; --y: {mouseY || 0}px;"
>
  <div class="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300 opacity-0 hover:opacity-100"
       style="background: radial-gradient(600px circle at var(--x) var(--y), rgba(59,130,246,0.06), transparent 40%);">
  </div>

  <div class="min-h-screen p-4 md:p-8 lg:p-12 max-w-6xl mx-auto flex flex-col gap-12">
    <header class="text-center py-12">
      <h1 class="select-none cursor-default text-7xl md:text-9xl font-black tracking-tighter text-white animate-pulse-subtle">
        ZEQLOUS
      </h1>
      <p class="select-none cursor-default text-xs md:text-sm uppercase tracking-[0.5em] text-zinc-500 font-medium mt-4">
        Do it. Then do it faster.
      </p>
    </header>

    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 relative z-10 auto-rows-[minmax(180px,auto)]">
      <TiltCard {mouseX} {mouseY} className="col-span-1 md:col-span-2 md:row-span-2">
        <About />
      </TiltCard>
  
      <TiltCard {mouseX} {mouseY} className="col-span-1 md:col-span-2 md:row-span-2">
        <Hobbies />
      </TiltCard>

      <TiltCard {mouseX} {mouseY} className="col-span-1 md:col-span-2 md:row-span-2">
        <Skills />
      </TiltCard>

      <TiltCard {mouseX} {mouseY} className="col-span-1 md:col-span-2 md:row-span-2">
        <MainGames />
      </TiltCard>

      <TiltCard {mouseX} {mouseY} className="col-span-1 md:col-span-2 md:row-span-2">
        <Job />
      </TiltCard>

      <TiltCard {mouseX} {mouseY} className="col-span-1 md:col-span-2 md:row-span-2">
        <Aspirations />
      </TiltCard>

      <TiltCard {mouseX} {mouseY} className="col-span-1 md:col-span-2 md:row-span-2">
        <Works />
      </TiltCard>
  
      <TiltCard {mouseX} {mouseY} className="col-span-1 md:col-span-2 md:row-span-2">
        <Contact />
      </TiltCard>
    </div>

    <div class="fixed bottom-0 left-0 w-full h-1 z-50 bg-white/5">
      <div class="h-full bg-pink-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
        style="width: {$scrollPercentage}%">
      </div>
    </div>
</main>

<style>
  .animate-pulse-subtle {
    background: linear-gradient(
      to right, 
      rgba(255,255,255,1) 20%, 
      rgb(238, 46, 255) 40%, 
      rgb(238, 46, 255) 60%, 
      rgb(255, 255, 255) 80%
    );
    background-size: 200% auto;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: shine 6s linear infinite;

    /* THE BACKLIGHT GLOW */
    filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.4)) 
            drop-shadow(0 0 30px rgba(255, 255, 255, 0.2));
  }

  @keyframes shine {
    to { background-position: 200% center; }
  }
</style>