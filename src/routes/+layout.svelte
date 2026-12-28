<script>
	import '../app.css';
	let { children } = $props();
</script>

<svelte:head>
	<title>zeqlous</title>
	<meta name="description" content="Aiden's corner of the internet: games, music, swimming, and things I've made." />
</svelte:head>

{@render children()}
