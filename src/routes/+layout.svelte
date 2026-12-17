<script>
	import '../app.css';
	let { children } = $props();
</script>

<svelte:head>
	<title>ZEQLOUS | Aiden Oltman</title>
	<meta name="description" content="Aiden Oltman (ZEQLOUS): software engineering student, gamer, swimmer." />
</svelte:head>

{@render children()}
