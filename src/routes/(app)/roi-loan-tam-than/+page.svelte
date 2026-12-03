<script>
	import { resolve } from '$app/paths';
	import BreadcrumbBar from '$lib/ui/BreadcrumbBar.svelte';
	import CatMascot from '$lib/cat/CatMascot.svelte';
	import { WiredButton, WiredDivider } from '$lib/ui/wired';
	import { happyOpenEyes } from '$lib/cat/index.js';
	import { m } from '$lib/paraglide/messages.js';
	import { JOURNEY_PATH } from '$lib/shared/routes.js';

	let { data } = $props();

	const breadcrumbs = [
		{ id: 'root', label: m.breadcrumb_root(), href: resolve(JOURNEY_PATH) },
		{ id: 'roi-loan-tam-than', label: m.disorders_title() }
	];
</script>

<svelte:head>
	<title>{m.disorders_title()} · {m.brand_name()}</title>
	<meta name="description" content={m.disorders_summary()} />
</svelte:head>

<div class="w-full bg-background font-body text-text-main select-none">
	<BreadcrumbBar crumbs={breadcrumbs} backHref={resolve(JOURNEY_PATH)} />

	<div class="w-full px-5 pt-5 pb-24">
		<header class="space-y-3">
			<h1 class="text-2xl font-bold tracking-tight text-balance">{m.disorders_title()}</h1>
			<p class="text-base text-text-subtle">{m.disorders_summary()}</p>
			<!-- Up front rather than at the end: this page must not read as a self-diagnosis guide. -->
			<p class="text-sm leading-relaxed text-text-subtle">{m.reader_disclaimer()}</p>

			<nav aria-labelledby="disorders-toc-title" class="pt-2">
				<h2 id="disorders-toc-title" class="text-sm font-semibold text-text-subtle">
					{m.disorders_toc_title()}
				</h2>
				<ol class="mt-1 list-decimal pl-6 marker:text-text-subtle">
					{#each data.groups as group (group.id)}
						<li>
							<a
								href="#{group.id}"
								class="inline-flex min-h-12 items-center text-base font-semibold text-primary underline underline-offset-4"
							>
								{group.title}
							</a>
						</li>
					{/each}
				</ol>
			</nav>
		</header>

		{#each data.groups as group (group.id)}
			<section id={group.id} class="anchor-target mt-14 space-y-4">
				<div>
					<h2 class="text-xl font-bold tracking-tight">{group.title}</h2>
					<p class="mt-1 text-base text-text-subtle" lang="en">{group.englishName}</p>
				</div>

				<div class="max-w-20">
					<WiredDivider
						stroke="currentColor"
						class="text-primary"
						strokeWidth={1.2}
						roughness={1.0}
					/>
				</div>

				{#each group.paragraphs as paragraph, i (i)}
					<p class="text-base">{paragraph}</p>
				{/each}

				<p class="text-base">
					<span class="font-medium">{m.disorders_examples()}</span>
					{group.examples.join(', ')}, v.v.
				</p>
			</section>
		{/each}

		<footer class="mt-16 space-y-5">
			<div class="mx-auto max-w-35">
				<WiredDivider
					stroke="currentColor"
					class="text-primary"
					strokeWidth={1.4}
					roughness={1.4}
				/>
			</div>
			<CatMascot
				autoplay={false}
				restImg={happyOpenEyes}
				sizeClass="h-24 w-24"
				sizes="64px"
				class="mx-auto w-fit"
			/>
			<WiredButton
				href={resolve(JOURNEY_PATH)}
				shape="bar"
				seed={2}
				fill="#EAF2EC"
				class="min-h-12 w-full px-4 py-2.5"
			>
				<span class="text-base font-semibold text-primary">{m.reader_back_to_journey()}</span>
			</WiredButton>
		</footer>
	</div>
</div>
