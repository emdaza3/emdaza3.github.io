<script lang="ts">
	import portrait from '#lib/assets/emily.jpg';

	// Build the scalloped lacework ring and pearl beads along an ellipse using
	// equal arc-length intervals per quadrant so every arch is uniform and
	// four-way symmetric, meeting cleanly at the four cardinal crests.
	const CX = 200;
	const CY = 250;
	const RX_BASE = 152;
	const RY_BASE = 186;
	const ARCH_HEIGHT = 11.5;
	const ARCHES_PER_QUADRANT = 10;

	type Point = { x: number; y: number };

	function ellipsePoint(t: number): Point {
		return {
			x: CX + RX_BASE * Math.cos(t),
			y: CY + RY_BASE * Math.sin(t)
		};
	}

	function ellipseNormal(t: number): Point {
		const nx = RY_BASE * Math.cos(t);
		const ny = RX_BASE * Math.sin(t);
		const len = Math.hypot(nx, ny);
		return { x: nx / len, y: ny / len };
	}

	function quadrantAngles(count: number): number[] {
		const steps = 1000;
		const halfPi = Math.PI / 2;
		const ts: number[] = [];
		const cum: number[] = [0];

		for (let i = 0; i <= steps; i++) {
			ts.push((i * halfPi) / steps);
		}
		for (let i = 1; i <= steps; i++) {
			const tm = 0.5 * (ts[i - 1] + ts[i]);
			const ds = Math.hypot(-RX_BASE * Math.sin(tm), RY_BASE * Math.cos(tm)) * (ts[i] - ts[i - 1]);
			cum.push(cum[i - 1] + ds);
		}

		const total = cum[steps];
		const angles = [0];
		let j = 0;
		for (let k = 1; k < count; k++) {
			const target = (total * k) / count;
			while (j < steps - 1 && cum[j + 1] < target) j++;
			const frac = (target - cum[j]) / (cum[j + 1] - cum[j]);
			angles.push(ts[j] + frac * (ts[j + 1] - ts[j]));
		}
		angles.push(halfPi);
		return angles;
	}

	function buildFiligree() {
		const q = quadrantAngles(ARCHES_PER_QUADRANT);
		const angles: number[] = [
			...q.slice(0, -1),
			...q.slice(1).reverse().map((t) => Math.PI - t),
			...q.slice(0, -1).map((t) => Math.PI + t),
			...q.slice(1).reverse().map((t) => 2 * Math.PI - t),
			2 * Math.PI
		];

		const commands: string[] = [];
		const innerPearls: Point[] = [];
		const outerBeads: Point[] = [];

		for (let i = 0; i < angles.length - 1; i++) {
			const t0 = angles[i];
			const t1 = angles[i + 1];
			const tm = 0.5 * (t0 + t1);
			const p0 = ellipsePoint(t0);
			const p1 = ellipsePoint(t1);
			const pm = ellipsePoint(tm);
			const n0 = ellipseNormal(t0);
			const n1 = ellipseNormal(t1);
			const nm = ellipseNormal(tm);

			const lift = ARCH_HEIGHT * 1.25;
			const c1x = p0.x + (pm.x - p0.x) * 0.28 + n0.x * lift;
			const c1y = p0.y + (pm.y - p0.y) * 0.28 + n0.y * lift;
			const c2x = p1.x + (pm.x - p1.x) * 0.28 + n1.x * lift;
			const c2y = p1.y + (pm.y - p1.y) * 0.28 + n1.y * lift;

			if (i === 0) {
				commands.push(`M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)}`);
			}
			commands.push(
				`C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`
			);

			innerPearls.push({
				x: pm.x + nm.x * 5,
				y: pm.y + nm.y * 5
			});

			// Leave room for the cardinal scroll crests by omitting the outer beads
			// directly behind them.
			const quad = Math.floor(i / ARCHES_PER_QUADRANT);
			const idx = i % ARCHES_PER_QUADRANT;
			const behindCrest =
				quad === 0 || quad === 2
					? idx === 0 || idx >= ARCHES_PER_QUADRANT - 2
					: idx <= 1 || idx === ARCHES_PER_QUADRANT - 1;

			if (!behindCrest) {
				outerBeads.push({
					x: pm.x + nm.x * 15.8,
					y: pm.y + nm.y * 15.8
				});
			}
		}

		return {
			scallopPath: `${commands.join(' ')} Z`,
			innerPearls,
			outerBeads
		};
	}

	const { scallopPath, innerPearls, outerBeads } = buildFiligree();
</script>

<!--
	An ornate cameo frame: concentric oval moldings, a scalloped lacework band
	with pearl beads, and calligraphic scroll crests at the four cardinal points.
	Drawn in currentColor so the entire frame shifts smoothly with the theme.
-->
<figure class="frame">
	<img src={portrait} alt="Portrait of Emily Daza" width="512" height="512" />

	<svg class="ornament" viewBox="0 0 400 500" aria-hidden="true">
		<!-- Concentric cameo moldings -->
		<ellipse cx="200" cy="250" rx="142" ry="176" fill="none" stroke="currentColor" stroke-width="1" opacity="0.72" />
		<ellipse cx="200" cy="250" rx="147.5" ry="181.5" fill="none" stroke="currentColor" stroke-width="2.35" />
		<ellipse cx="200" cy="250" rx="152" ry="186" fill="none" stroke="currentColor" stroke-width="0.95" opacity="0.72" />

		<!-- Scalloped lacework ribbon -->
		<path d={scallopPath} fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" />

		<!-- Pearls nestled inside each scallop and outer pinpoint halo -->
		{#each innerPearls as dot, i (i)}
			<circle cx={dot.x.toFixed(2)} cy={dot.y.toFixed(2)} r="2.05" fill="currentColor" />
		{/each}
		{#each outerBeads as dot, i (i)}
			<circle cx={dot.x.toFixed(2)} cy={dot.y.toFixed(2)} r="1.5" fill="currentColor" />
		{/each}

		<!-- Top & bottom calligraphic crests -->
		{#each [undefined, 'translate(0 500) scale(1 -1)'] as transform, i (i)}
			<g {transform}>
				<path
					d="M 200 19 C 201.8 29.5, 205.5 34, 212.5 35.5 C 205.5 37, 201.8 41.5, 200 52 C 198.2 41.5, 194.5 37, 187.5 35.5 C 194.5 34, 198.2 29.5, 200 19 Z M 202.4 35.5 A 2.4 2.4 0 1 0 197.6 35.5 A 2.4 2.4 0 1 0 202.4 35.5 Z"
					fill="currentColor"
					fill-rule="evenodd"
				/>
				<line x1="200" y1="51" x2="200" y2="64" stroke="currentColor" stroke-width="1.4" />
				<circle cx="200" cy="11.5" r="2.35" fill="currentColor" />
				<circle cx="191.5" cy="16.5" r="1.4" fill="currentColor" />
				<circle cx="208.5" cy="16.5" r="1.4" fill="currentColor" />

				<!-- Left & right sweeping scrolls -->
				<path
					d="M 200 52 C 192 43, 174 24, 153 28.5 C 142 31, 140.5 43, 149 45.5 C 154.5 47, 157.5 41.5, 153.5 38.5"
					fill="none"
					stroke="currentColor"
					stroke-width="1.65"
					stroke-linecap="round"
				/>
				<path
					d="M 150 29.5 C 138 33, 131 44, 124 52.5"
					fill="none"
					stroke="currentColor"
					stroke-width="1.15"
					stroke-linecap="round"
					opacity="0.92"
				/>
				<circle cx="120" cy="56.5" r="1.55" fill="currentColor" />
				<circle cx="165" cy="22" r="1.4" fill="currentColor" />

				<path
					d="M 200 52 C 208 43, 226 24, 247 28.5 C 258 31, 259.5 43, 251 45.5 C 245.5 47, 242.5 41.5, 246.5 38.5"
					fill="none"
					stroke="currentColor"
					stroke-width="1.65"
					stroke-linecap="round"
				/>
				<path
					d="M 250 29.5 C 262 33, 269 44, 276 52.5"
					fill="none"
					stroke="currentColor"
					stroke-width="1.15"
					stroke-linecap="round"
					opacity="0.92"
				/>
				<circle cx="280" cy="56.5" r="1.55" fill="currentColor" />
				<circle cx="235" cy="22" r="1.4" fill="currentColor" />
			</g>
		{/each}

		<!-- Right & left cameo clasps -->
		{#each [undefined, 'translate(400 0) scale(-1 1)'] as transform, i (i)}
			<g {transform}>
				<path
					d="M 387.5 250 C 380 251.5, 377 254.5, 375.5 261 C 374 254.5, 371 251.5, 363.5 250 C 371 248.5, 374 245.5, 375.5 239 C 377 245.5, 380 248.5, 387.5 250 Z M 377.4 250 A 1.9 1.9 0 1 0 373.6 250 A 1.9 1.9 0 1 0 377.4 250 Z"
					fill="currentColor"
					fill-rule="evenodd"
				/>
				<line x1="352" y1="250" x2="364" y2="250" stroke="currentColor" stroke-width="1.3" />
				<circle cx="393.5" cy="250" r="2.1" fill="currentColor" />

				<path
					d="M 364 250 C 371 243, 386 229, 383.5 217 C 381.5 210, 374 210.5, 373.2 216 C 372.8 219.5, 376 221.5, 378 219.2"
					fill="none"
					stroke="currentColor"
					stroke-width="1.45"
					stroke-linecap="round"
				/>
				<circle cx="379.5" cy="205" r="1.45" fill="currentColor" />

				<path
					d="M 364 250 C 371 257, 386 271, 383.5 283 C 381.5 290, 374 289.5, 373.2 284 C 372.8 280.5, 376 278.5, 378 280.8"
					fill="none"
					stroke="currentColor"
					stroke-width="1.45"
					stroke-linecap="round"
				/>
				<circle cx="379.5" cy="295" r="1.45" fill="currentColor" />
			</g>
		{/each}
	</svg>
</figure>

<style>
	.frame {
		position: relative;
		width: calc(var(--portrait-width, 15rem) * 1.32);
		max-width: 100%;
		aspect-ratio: 4 / 5;
		margin: 0;
	}

	img {
		position: absolute;
		inset: 16%;
		display: block;
		width: 68%;
		height: 68%;
		object-fit: cover;
		object-position: 50% 30%;
		border-radius: 50%;
	}

	.ornament {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}
</style>
