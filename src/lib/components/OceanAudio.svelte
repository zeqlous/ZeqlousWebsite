<script>
	// Generated ambient ocean: brown noise through a low-pass filter whose
	// volume swells like waves. Gets muffled the deeper you scroll. Muted by default.
	let { depth = 0 } = $props();

	let on = $state(false);
	let audio; // { ctx, filter, master }

	function start() {
		const ctx = new AudioContext();
		const len = ctx.sampleRate * 4;
		const buf = ctx.createBuffer(1, len, ctx.sampleRate);
		const data = buf.getChannelData(0);
		let last = 0;
		for (let i = 0; i < len; i++) {
			last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
			data[i] = last * 3.5;
		}
		const src = ctx.createBufferSource();
		src.buffer = buf;
		src.loop = true;

		const filter = ctx.createBiquadFilter();
		filter.type = 'lowpass';
		filter.frequency.value = 700;

		const swell = ctx.createGain();
		swell.gain.value = 0.6;
		const lfo = ctx.createOscillator();
		lfo.frequency.value = 0.12;
		const lfoDepth = ctx.createGain();
		lfoDepth.gain.value = 0.4;
		lfo.connect(lfoDepth).connect(swell.gain);

		const master = ctx.createGain();
		master.gain.value = 0;
		src.connect(filter).connect(swell).connect(master).connect(ctx.destination);
		src.start();
		lfo.start();
		audio = { ctx, filter, master };
	}

	function toggle() {
		if (!audio) start();
		on = !on;
		const { ctx, master } = audio;
		if (on) ctx.resume();
		master.gain.setTargetAtTime(on ? 0.5 : 0, ctx.currentTime, 0.4);
	}

	$effect(() => {
		if (audio) audio.filter.frequency.setTargetAtTime(700 - depth * 550, audio.ctx.currentTime, 0.3);
	});
</script>

<button
	onclick={(e) => {
		e.stopPropagation();
		toggle();
	}}
	class="hud-btn"
	aria-pressed={on}
	aria-label={on ? 'Mute ocean sound' : 'Play ocean sound'}
>
	{on ? '♪ sound on' : '♪ sound off'}
</button>
