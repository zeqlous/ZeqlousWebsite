<script>
  import "../app.css";
  import { Globe, Check, Home } from 'lucide-svelte';
  let showLangs = false;
  let currentLang = 'EN';

  const langs = [
    {id: 'EN', name: 'English', flag: 'us'},
    {id: 'ES', name: 'Spanish', flag: 'sp'},
    {id: 'PT', name: 'Portuguese', flag: 'bs'}
  ]
</script>

<nav class="fixed top-6 left-6 right-6 z-50 flex justify-between pointer-events-none">
  <a href="/" class="pointer-events-auto p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
    <Home size={20} class="text-white" />
  </a>

  <div class="relative pointer-events-auto">
    <button 
      on:click={() => showLangs = !showLangs}
      class="flex items-center gap-2 px-3 py-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10"
    >
      <Globe size={16} />
      <span class="text-xs font-bold">{currentLang}</span>
    </button>

    {#if showLangs}
      <div class="absolute right-0 mt-2 w-40 bg-zinc-900 border border-white/10 rounded-2xl p-2 shadow-2xl">
        {#each langs as lang}
          <button 
            on:click={() => { currentLang = lang.id; showLangs = false; }}
            class="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/5 text-xs {currentLang === lang.id ? 'text-white' : 'text-zinc-500'}"
          >
            <div class="flex items-center gap-2">
              <span>{lang.flag}</span> {lang.name}
            </div>
            {#if currentLang === lang.id}<Check size={14} class="text-blue-500" />{/if}
          </button>
        {/each}
      </div>
    {/if}
  </div>
</nav>

<slot />