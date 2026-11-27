import { FOLDERS_DATA } from './folderData.js';
import { slugify } from '$lib/shared/text.js';
import { stepHref } from '$lib/journey/reading.js';
import { JOURNEY_PATH } from '$lib/shared/routes.js';
import { pickerHref } from '$lib/trail/trail.js';
import { m } from '$lib/paraglide/messages.js';

/**
 * @typedef {import('./folderData.js').Folder} Folder
 * @typedef {import('./folderData.js').Subfolder} Subfolder
 * @typedef {import('./folderData.js').FolderItem} FolderItem
 * @typedef {Pick<Folder, 'id' | 'title' | 'shortTitle' | 'summary' | 'chapter'> & { step: number }} FolderSummary
 * @typedef {NonNullable<ReturnType<typeof getFolder>>} StepPage
 * @typedef {import('$lib/shared/routes.js').AppPath} AppPath
 * @typedef {{ href: AppPath, label: string }} NavLink
 * @typedef {{
 *   versionHrefs: { short: AppPath, detailed: AppPath },
 *   prev: NavLink | null,
 *   next: NavLink | null,
 *   end: NavLink,
 *   links: NavLink[]
 * }} StepNav
 */

export const STEP_COUNT = FOLDERS_DATA.length;

/** @param {Folder} folder @param {number} index @returns {FolderSummary} */
function summarize(folder, index) {
	const { id, title, shortTitle, summary, chapter } = folder;
	return { id, title, shortTitle, summary, chapter, step: index + 1 };
}

/** The journey steps, in reading order. @returns {FolderSummary[]} */
export function listFolders() {
	return FOLDERS_DATA.map(summarize);
}

/**
 * Page-ready step: every item gets a stable, unique `anchor` so search results and deep links
 * can jump straight to it.
 * @param {string} id
 */
export function getFolder(id) {
	const index = FOLDERS_DATA.findIndex((f) => f.id === id);
	if (index === -1) return null;
	const folder = FOLDERS_DATA[index];
	const prev = FOLDERS_DATA[index - 1];
	const next = FOLDERS_DATA[index + 1];

	return {
		folder: {
			...folder,
			subfolders: folder.subfolders.map((sub) => ({
				...sub,
				items: sub.items.map((item) => ({ ...item, anchor: itemAnchor(sub, item) }))
			}))
		},
		step: index + 1,
		stepCount: STEP_COUNT,
		prevFolder: prev ? summarize(prev, index - 1) : null,
		nextFolder: next ? summarize(next, index + 1) : null
	};
}

/**
 * @param {Pick<Subfolder, 'id'>} subfolder
 * @param {Pick<FolderItem, 'title'>} item
 */
export function itemAnchor(subfolder, item) {
	return `${subfolder.id}--${slugify(item.title)}`;
}

/**
 * Where a step page sits and where it leads: the Journey's order, or the visitor's Trail when they
 * follow one. Every step link keeps the short/detailed version (and the Trail while on it).
 * @param {StepPage} page
 * @param {import('$lib/trail/trail.js').TrailPosition | null} trail
 * @param {boolean} detailed
 * @returns {StepNav}
 */
export function stepNav(page, trail, detailed) {
	const { folder } = page;
	const key = trail?.key;
	return {
		versionHrefs: {
			short: stepHref(folder.id, { trail: key }),
			detailed: stepHref(folder.id, { detailed: true, trail: key })
		},
		...(trail ? trailNav(trail, detailed) : journeyNav(page, detailed))
	};
}

/**
 * @param {StepPage} page
 * @param {boolean} detailed
 * @returns {Omit<StepNav, 'versionHrefs'>}
 */
function journeyNav({ prevFolder, nextFolder }, detailed) {
	return {
		prev: prevFolder
			? { href: stepHref(prevFolder.id, { detailed }), label: m.reader_prev() }
			: null,
		next: nextFolder
			? { href: stepHref(nextFolder.id, { detailed }), label: nextFolder.shortTitle }
			: null,
		end: { href: JOURNEY_PATH, label: m.reader_back_to_journey() },
		links: nextFolder ? [{ href: JOURNEY_PATH, label: m.reader_back_to_journey() }] : []
	};
}

/**
 * On a Trail "next" follows the Trail; its last stop leads to
 * the whole Journey.
 * @param {import('$lib/trail/trail.js').TrailPosition} trail
 * @param {boolean} detailed
 * @returns {Omit<StepNav, 'versionHrefs'>}
 */
function trailNav(trail, detailed) {
	const { key, index, stops } = trail;
	const prev = stops[index - 1];
	const next = stops[index + 1];
	return {
		prev: prev
			? { href: stepHref(prev.step, { detailed, trail: key }), label: m.trail_prev() }
			: null,
		next: next ? { href: stepHref(next.step, { detailed, trail: key }), label: next.title } : null,
		end: { href: pickerHref(), label: m.trail_ask_again() },
		links: next ? [] : [{ href: JOURNEY_PATH, label: m.reader_back_to_journey() }]
	};
}
