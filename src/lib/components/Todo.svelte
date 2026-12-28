<script>
	import { dev } from '$app/env';
	// Something still to be written. Visitors never see it; you do, while running `npm run dev`.
	let { file, field } = $props();
</script>

{#if dev}<p class="hint">to write: {field} in {file}</p>{/if}
