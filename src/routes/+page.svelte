<script lang="ts">
	import { demoMonitors, formatCadence, toneFromAvailability } from '$lib';

	const cards = [
		{
			label: 'Monitors',
			value: String(demoMonitors.length),
			text: 'HTTP checks with bounded latency and predictable cadence.'
		},
		{
			label: 'Checks / hour',
			value: String(
				demoMonitors.reduce((sum, item) => sum + Math.floor(3600 / item.cadenceSeconds), 0)
			),
			text: 'Designed for tight loops without losing clear failure history.'
		},
		{
			label: 'Regions',
			value: '3',
			text: 'Ready for multi-region workers and durable incident timelines.'
		}
	] as const;
</script>

<svelte:head>
	<title>uptime-zonta</title>
	<meta
		name="description"
		content="Reliability-first uptime monitoring built with SvelteKit, Bun, SQLite, and Drizzle."
	/>
</svelte:head>

<div class="min-h-screen bg-background">
	<main class="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 sm:px-10 lg:px-12">
		<section class="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
			<div class="rounded-3xl border border-border bg-card p-8 shadow-sm">
				<p class="text-sm font-medium tracking-[0.3em] text-muted-foreground uppercase">
					Uptime monitoring
				</p>
				<h1 class="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
					Monitor critical endpoints without hiding failure details behind starter-kit noise.
				</h1>
				<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
					This app is set up for predictable checks, durable history, and fast operational feedback.
					The repository now ships with Bun-native hooks, CI validation, and project-specific
					starter content instead of scaffold defaults.
				</p>
			</div>

			<div
				class="rounded-3xl border border-border bg-primary p-8 text-primary-foreground shadow-sm"
			>
				<p class="text-sm font-medium tracking-[0.3em] text-primary-foreground/80 uppercase">
					Guardrails
				</p>
				<ul class="mt-6 space-y-4 text-sm leading-6">
					<li>Pre-commit blocks broken types and formatting drift.</li>
					<li>Pre-push blocks failing tests and broken production builds.</li>
					<li>CI mirrors the same Bun pipeline on every push and pull request.</li>
				</ul>
			</div>
		</section>

		<section class="grid gap-4 md:grid-cols-3">
			{#each cards as card (card.label)}
				<div class="rounded-2xl border border-border bg-card p-6 shadow-sm">
					<p class="text-sm text-muted-foreground">{card.label}</p>
					<p class="mt-3 text-3xl font-semibold tracking-tight">{card.value}</p>
					<p class="mt-3 text-sm leading-6 text-muted-foreground">{card.text}</p>
				</div>
			{/each}
		</section>

		<section class="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
			<div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<p class="text-sm font-medium tracking-[0.3em] text-muted-foreground uppercase">
						Sample monitors
					</p>
					<h2 class="mt-2 text-2xl font-semibold tracking-tight">
						Baseline checks in this starter
					</h2>
				</div>
				<p class="text-sm text-muted-foreground">
					Project-specific data replaced the generic Vitest example files.
				</p>
			</div>

			<div class="mt-6 grid gap-4 lg:grid-cols-3">
				{#each demoMonitors as item (item.name)}
					<div class="rounded-2xl border border-border bg-muted/40 p-5">
						<div class="flex items-start justify-between gap-4">
							<div>
								<h3 class="text-lg font-medium">{item.name}</h3>
								<p class="mt-1 text-sm text-muted-foreground">{item.target}</p>
							</div>
							<span
								class={`rounded-full px-3 py-1 text-xs font-medium ${
									toneFromAvailability(item.availability) === 'stable'
										? 'bg-emerald-500/15 text-emerald-700'
										: toneFromAvailability(item.availability) === 'watch'
											? 'bg-amber-500/15 text-amber-700'
											: 'bg-rose-500/15 text-rose-700'
								}`}
							>
								{item.availability.toFixed(3)}%
							</span>
						</div>
						<div class="mt-5 grid grid-cols-3 gap-3 text-sm">
							<div>
								<p class="text-muted-foreground">Cadence</p>
								<p class="mt-1 font-medium">{formatCadence(item.cadenceSeconds)}</p>
							</div>
							<div>
								<p class="text-muted-foreground">Latency</p>
								<p class="mt-1 font-medium">{item.latencyMs}ms</p>
							</div>
							<div>
								<p class="text-muted-foreground">Incidents</p>
								<p class="mt-1 font-medium">{item.incidents}</p>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</section>
	</main>
</div>
