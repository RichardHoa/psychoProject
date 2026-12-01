import { FOLDERS_DATA } from './folderData.js';
import { DISORDER_GROUPS } from './disorderData.js';
import { stepHref } from '$lib/journey/reading.js';
import { DISORDERS_PATH } from '$lib/shared/routes.js';
import { m } from '$lib/paraglide/messages.js';
import { foldText } from '$lib/shared/text.js';

/**
 * @typedef {{
 *   id: string,
 *   title: string,
 *   desc: string,
 *   category: string,
 *   href: import('$lib/shared/routes.js').AppPath
 * }} SearchResult
 */

const DISORDERS_CATEGORY = 'Tham khảo';

/**
 * One entry per journey step, matched on the step's big title only (or its short name, the same
 * title as shown in the breadcrumb), then the Disorders guide and each of its groups (also matched
 * on the English name). Section and item headings and body text are not searched.
 */
const INDEX = [
	...FOLDERS_DATA.map((folder, index) =>
		entry(
			{
				id: folder.id,
				title: folder.title,
				desc: folder.summary,
				category: `Bước ${index + 1}`,
				href: stepHref(folder.id)
			},
			folder.shortTitle
		)
	),
	entry({
		id: 'roi-loan-tam-than',
		title: m.disorders_title(),
		desc: m.disorders_summary(),
		category: DISORDERS_CATEGORY,
		href: DISORDERS_PATH
	}),
	...DISORDER_GROUPS.map((group) =>
		entry(
			{
				id: group.id,
				title: group.title,
				desc: group.englishName,
				category: DISORDERS_CATEGORY,
				href: `${DISORDERS_PATH}#${group.id}`
			},
			group.englishName
		)
	)
];

/** @param {SearchResult} result @param {string} [altTitle] Another title to match but not display. */
function entry(result, altTitle = '') {
	return { result, title: normalize(`${result.title} ${altTitle}`) };
}

/**
 * Case- and diacritic-insensitive, punctuation dropped: "Bảo Mật?" and "bao mat" are the same text.
 * @param {string} text
 */
function normalize(text) {
	return foldText(text)
		.replace(/[^a-z0-9]+/g, ' ')
		.trim();
}

/**
 * Every word of the query must appear in the title; titles containing the whole query as a
 * phrase rank first, otherwise index order is kept.
 * @param {string} query
 * @returns {SearchResult[]}
 */
export function search(query) {
	const phrase = normalize(query);
	const terms = phrase.split(' ').filter(Boolean);
	if (terms.length === 0) return [];

	const hits = INDEX.filter((e) => terms.every((term) => e.title.includes(term)));
	return [
		...hits.filter((e) => e.title.includes(phrase)),
		...hits.filter((e) => !e.title.includes(phrase))
	].map((e) => e.result);
}

/** Quick-pick questions; the test suite checks each one returns results. */
export function searchSuggestions() {
	return [{ label: 'Chuyên gia uy tín' }, { label: 'Nhà tham vấn làm gì?' }];
}
