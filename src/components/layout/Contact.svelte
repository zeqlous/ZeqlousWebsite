<script>
  import {Mail, ExternalLink } from 'lucide-svelte';
  
  const socials = [
    { name: 'Email', icon: Mail, href: 'mailto:hello@example.com' }
  ];
</script>

<div class="flex flex-col h-full p-6 justify-between">
  <h2 class="text-zinc-500 text-sm font-medium uppercase tracking-widest">Connect:</h2>
  
  <div class="grid grid-cols-1 gap-2">
    {#each socials as social}
      <a 
        href={social.href} 
        target="_blank"
        class="group flex justify-between p-2 rounded-xl bg-white/0 hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-300"
      >
        <div class="flex items-start gap-3">
          <svelte:component this={social.icon} size={20} class="w-full text-zinc-400 group-hover:text-pink-400 transition-colors" />
          <span class="text-zinc-300 font-medium">{social.name}</span>
        </div>
        <ExternalLink size={14} class="text-zinc-600 opacity-0 group-hover:opacity-100 transition-all transform translate-y-1 group-hover:translate-y-0" />
      </a>
    {/each}
  </div>
</div>