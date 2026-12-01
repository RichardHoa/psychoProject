<script>
	import { appHref } from '$lib/shared/appHref.js';
	import { resolve } from '$app/paths';
	import { onMount, untrack } from 'svelte';
	import { RoughIcon } from '$lib/ui/wired';
	import { m } from '$lib/paraglide/messages.js';

	/**
	 * Search form + results, shared by the /tim-kiem page and its overlay version.
	 * Without JavaScript it is a plain GET form and plain links. With JavaScript, `onQuery`
	 * takes over and results update as you type.
	 * @type {{
	 *   query: string,
	 *   results: import('$lib/server/search.js').SearchResult[],
	 *   suggestions: { label: string }[],
	 *   autofocus?: boolean,
	 *   onQuery?: (query: string) => unknown
	 * }}
	 */
	let { query, results, suggestions, autofocus = false, onQuery } = $props();

	const TYPE_DEBOUNCE_MS = 200;

	// The input is owned locally after the first render: syncing it from `query` on every
	// response would overwrite whatever the visitor typed while the request was in flight.
	let value = $state(untrack(() => query));
	/** @type {HTMLInputElement | undefined} */
	let input = $state();
	/** @type {ReturnType<typeof setTimeout> | undefined} */
	let typingTimer;

	const hasQuery = $derived(query.trim().length > 0);

	/** @param {string} next */
	function runNow(next) {
		clearTimeout(typingTimer);
		value = next;
		onQuery?.(next.trim());
	}

	/** @param {Event & { currentTarget: HTMLInputElement }} e */
	function handleInput(e) {
		value = e.currentTarget.value;
		clearTimeout(typingTimer);
		typingTimer = setTimeout(() => onQuery?.(value.trim()), TYPE_DEBOUNCE_MS);
	}

	/** @param {SubmitEvent} e */
	function handleSubmit(e) {
		if (!onQuery) return;
		e.preventDefault();
		runNow(value);
	}

	/**
	 * Chips and "clear" are links (so they work without JavaScript); with it, they update in place.
	 * @param {MouseEvent} e
	 * @param {string} next
	 */
	function handleLink(e, next) {
		if (!onQuery) return;
		e.preventDefault();
		runNow(next);
		input?.focus();
	}

	/** @type {import('svelte/attachments').Attachment<HTMLInputElement>} */
	function focusOnMount(el) {
		if (autofocus) el.focus();
	}

	// ---- Voice search (JavaScript-only enhancement, shown only where the browser supports it) ----
	// Vietnamese only. Interim results are on because some engines (Safari) never deliver a final
	// result otherwise; the latest transcript is applied live and committed when listening ends.
	let voiceSupported = $state(false);
	let isListening = $state(false);
	let voiceError = $state('');
	/** @type {any} */
	let recognition = null;

	onMount(() => {
		// @ts-ignore - vendor-prefixed, not in lib.dom
		voiceSupported = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
		return () => {
			clearTimeout(typingTimer);
			recognition?.abort();
		};
	});

	/** @param {string} code SpeechRecognitionErrorEvent.error */
	function voiceErrorMessage(code) {
		if (code === 'not-allowed' || code === 'service-not-allowed') return m.search_voice_denied();
		if (code === 'no-speech') return m.search_voice_no_speech();
		if (code === 'network') return m.search_voice_network();
		return m.search_voice_error();
	}

	function toggleVoiceSearch() {
		if (recognition) {
			recognition.stop();
			return;
		}

		// @ts-ignore - vendor-prefixed, not in lib.dom
		const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
		const current = new Recognition();
		current.lang = 'vi-VN';
		current.continuous = false;
		current.interimResults = true;
		current.maxAlternatives = 1;

		let transcript = '';

		/** @param {any} event */
		current.onresult = (event) => {
			transcript = Array.from(event.results, (/** @type {any} */ r) => r[0].transcript).join('');
			clearTimeout(typingTimer);
			value = transcript;
		};
		/** @param {any} event */
		current.onerror = (event) => {
			if (event.error !== 'aborted') voiceError = voiceErrorMessage(event.error);
		};
		current.onend = () => {
			isListening = false;
			recognition = null;
			if (transcript.trim()) runNow(transcript);
		};

		voiceError = '';
		try {
			current.start();
			recognition = current;
			isListening = true;
		} catch {
			voiceError = m.search_voice_error();
		}
	}
</script>

<div class="flex min-h-0 flex-1 flex-col">
	<!-- Top Bar / Input. Pages under the sticky navbar set --search-bar-top to sit below it. -->
	<div
		class="sticky top-[var(--search-bar-top,0px)] z-20 border-b-[1.5px] border-sketch-border bg-surface-off-white p-4 sm:p-5"
	>
		<form
			method="GET"
			action="/tim-kiem"
			role="search"
			onsubmit={handleSubmit}
			class="relative flex items-center"
		>
			<div class="pointer-events-none absolute left-4 flex items-center">
				<RoughIcon name="search" size={22} class="text-primary" strokeWidth={1.8} />
			</div>

			<input
				type="search"
				name="q"
				bind:this={input}
				{value}
				oninput={handleInput}
				autocomplete="off"
				enterkeyhint="search"
				aria-label={m.search_open()}
				placeholder={m.home_search_placeholder()}
				class="h-13 w-full rounded-2xl border-[1.5px] border-sketch-border bg-white pr-24 pl-12 text-sm font-semibold text-text-main shadow-xs transition-shadow placeholder:text-text-subtle/70 [&::-webkit-search-cancel-button]:hidden"
				{@attach focusOnMount}
			/>

			<div class="absolute right-2.5 flex items-center gap-1.5">
				{#if value}
					<a
						href={resolve('/tim-kiem')}
						onclick={(e) => handleLink(e, '')}
						class="rounded-full p-1.5 text-text-subtle hover:text-text-main"
						title={m.search_clear()}
						aria-label={m.search_clear()}
					>
						<RoughIcon name="close" size={16} stroke="currentColor" strokeWidth={1.8} />
					</a>
				{/if}

				{#if voiceSupported}
					<button
						type="button"
						onclick={toggleVoiceSearch}
						title={m.search_voice()}
						aria-label={m.search_voice()}
						aria-pressed={isListening}
						class="sketch-button flex items-center justify-center rounded-xl p-2 transition-all {isListening
							? 'bg-emergency-red text-white motion-safe:animate-pulse'
							: 'bg-warm-sage text-primary'}"
					>
						<RoughIcon name="mic" size={18} stroke="currentColor" strokeWidth={1.8} />
					</button>
				{:else}
					<button
						type="submit"
						class="sketch-button rounded-xl bg-warm-sage px-2.5 py-1.5 text-sm font-bold text-primary"
					>
						{m.search_submit()}
					</button>
				{/if}
			</div>
		</form>

		{#if isListening}
			<p class="fade-in mt-2.5 px-2 text-sm font-semibold text-primary" role="status">
				{m.search_listening()}
			</p>
		{/if}

		{#if voiceError}
			<p class="fade-in mt-2 px-2 text-sm font-semibold text-emergency-red" role="alert">
				{voiceError}
			</p>
		{/if}
	</div>

	<!-- Body -->
	<div class="min-h-[200px] flex-1 space-y-4 overflow-y-auto p-4 sm:p-5" aria-live="polite">
		{#if !hasQuery}
			<div class="fade-in space-y-3.5 py-1">
				<div class="flex items-center justify-between px-1">
					<span class="text-sm font-semibold tracking-wider text-text-subtle uppercase">
						{m.search_suggestions()}
					</span>
					<span class="text-sm text-text-subtle">{m.search_suggestions_hint()}</span>
				</div>

				<ul class="space-y-2.5">
					{#each suggestions as chip (chip.label)}
						<li>
							<a
								href={resolve(`/tim-kiem?q=${encodeURIComponent(chip.label)}`)}
								onclick={(e) => handleLink(e, chip.label)}
								class="sketch-card group flex items-center justify-between gap-3 rounded-2xl bg-white p-3.5 text-left text-sm font-semibold text-text-main transition-all active:scale-[0.98]"
							>
								<span class="transition-colors group-hover:text-primary">{chip.label}</span>
								<RoughIcon name="arrow_forward" size={14} stroke="#5A6561" strokeWidth={1.8} />
							</a>
						</li>
					{/each}
				</ul>
			</div>
		{:else if results.length === 0}
			<div class="fade-in space-y-2 py-10 text-center text-text-subtle">
				<h2 class="text-sm font-semibold text-text-main">{m.search_no_results({ query })}</h2>
				<p class="mx-auto max-w-xs text-sm text-text-subtle">{m.search_no_results_hint()}</p>
			</div>
		{:else}
			<div class="fade-in space-y-2.5">
				<p class="px-1 text-sm font-semibold text-text-subtle">
					{m.search_result_count({ count: results.length })}
				</p>

				<ul class="space-y-2.5">
					{#each results as item (item.id)}
						<li>
							<a
								href={appHref(item.href)}
								class="sketch-card group block rounded-2xl bg-white p-3.5 text-left transition-all"
							>
								<span class="mb-1 flex items-center justify-between gap-2">
									<span
										class="sketch-pill truncate rounded-md bg-warm-sage px-2 py-0.5 text-sm font-semibold text-primary"
									>
										{item.category}
									</span>
									<RoughIcon name="arrow_forward" size={14} stroke="#5A6561" strokeWidth={1.8} />
								</span>
								<span
									class="block text-sm font-bold text-text-main transition-colors group-hover:text-primary"
								>
									{item.title}
								</span>
								<span class="mt-0.5 line-clamp-2 block text-sm leading-relaxed text-text-subtle">
									{item.desc}
								</span>
							</a>
						</li>
					{/each}
				</ul>
			</div>
		{/if}
	</div>
</div>
