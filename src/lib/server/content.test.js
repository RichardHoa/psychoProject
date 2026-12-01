import { describe, expect, it } from 'vitest';
import { getFolder, listFolders, stepNav } from './content.js';
import { getTrailPosition } from './trail.js';

describe('the Journey', () => {
	it('groups the four "in the counselling room" steps under one chapter', () => {
		const inTheRoom = listFolders()
			.filter((f) => f.chapter === 'Điều gì diễn ra trong phòng tham vấn?')
			.map((f) => f.id);
		expect(inTheRoom).toEqual(['nha-tham-van', 'quyen-than-chu', 'bao-mat', 'chon-chuyen-gia']);
	});
});

describe('step navigation on the Journey', () => {
	/** @param {string} id @param {boolean} [detailed] */
	const nav = (id, detailed = false) =>
		stepNav(/** @type {import('./content.js').StepPage} */ (getFolder(id)), null, detailed);

	it('leads a middle step to the next step', () => {
		const n = nav('ai-giup-ban');
		expect(n.prev).toEqual({ href: '/hanh-trinh/than-chu', label: 'Bước trước' });
		expect(n.next).toEqual({ href: '/hanh-trinh/nha-tham-van', label: 'Nhà tham vấn làm gì?' });
		expect(n.links).toEqual([{ href: '/hanh-trinh', label: 'Xem toàn bộ hành trình' }]);
	});

	it('has no previous step on the first step', () => {
		const n = nav('than-chu');
		expect(n.prev).toBeNull();
		expect(n.next?.href).toBe('/hanh-trinh/ai-giup-ban');
	});

	it('ends the Journey on the last step with a way back to it', () => {
		const n = nav('ho-tro-chuyen-nghiep');
		expect(n.prev?.href).toBe('/hanh-trinh/chon-chuyen-gia');
		expect(n.next).toBeNull();
		expect(n.end).toEqual({ href: '/hanh-trinh', label: 'Xem toàn bộ hành trình' });
		expect(n.links).toEqual([]);
	});

	it('switches version on the same step and keeps the detailed version when moving on', () => {
		const n = nav('ai-giup-ban', true);
		expect(n.versionHrefs).toEqual({
			short: '/hanh-trinh/ai-giup-ban',
			detailed: '/hanh-trinh/ai-giup-ban?che-do=chi-tiet'
		});
		expect(n.prev?.href).toBe('/hanh-trinh/than-chu?che-do=chi-tiet');
		expect(n.next?.href).toBe('/hanh-trinh/nha-tham-van?che-do=chi-tiet');
	});
});

describe('step navigation on a Trail', () => {
	const key = 'phu-huynh.con-khac-la';
	/** @param {string} id @param {boolean} [detailed] */
	const nav = (id, detailed = false) =>
		stepNav(
			/** @type {import('./content.js').StepPage} */ (getFolder(id)),
			getTrailPosition(key, id),
			detailed
		);

	it('follows the Trail from its first stop and keeps the Trail', () => {
		const n = nav('ai-giup-ban');
		expect(n.prev).toBeNull();
		expect(n.next).toEqual({
			href: '/hanh-trinh/chon-chuyen-gia?lo-trinh=phu-huynh.con-khac-la',
			label: 'Cách nhận biết nơi uy tín'
		});
	});

	it('goes back along the Trail from a middle stop, not the Journey', () => {
		const n = nav('chon-chuyen-gia');
		expect(n.prev).toEqual({
			href: '/hanh-trinh/ai-giup-ban?lo-trinh=phu-huynh.con-khac-la',
			label: 'Phần trước'
		});
		expect(n.next?.href).toBe('/hanh-trinh/ho-tro-chuyen-nghiep?lo-trinh=phu-huynh.con-khac-la');
	});

	it('offers no extra links before the last stop', () => {
		expect(nav('chon-chuyen-gia').links).toEqual([]);
	});

	it('ends the Trail with "ask again" and a link to the whole Journey', () => {
		const n = nav('ho-tro-chuyen-nghiep');
		expect(n.next).toBeNull();
		expect(n.end).toEqual({ href: '/trang-chu#ban-la-ai', label: 'Hỏi Mèo điều khác' });
		expect(n.links).toEqual([{ href: '/hanh-trinh', label: 'Xem toàn bộ hành trình' }]);
	});

	it('keeps both the detailed version and the Trail on every step link', () => {
		const n = nav('chon-chuyen-gia', true);
		const onTrail = '?che-do=chi-tiet&lo-trinh=phu-huynh.con-khac-la';
		expect(n.versionHrefs).toEqual({
			short: '/hanh-trinh/chon-chuyen-gia?lo-trinh=phu-huynh.con-khac-la',
			detailed: `/hanh-trinh/chon-chuyen-gia${onTrail}`
		});
		expect(n.prev?.href).toBe(`/hanh-trinh/ai-giup-ban${onTrail}`);
		expect(n.next?.href).toBe(`/hanh-trinh/ho-tro-chuyen-nghiep${onTrail}`);
	});
});
