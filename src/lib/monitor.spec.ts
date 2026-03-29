import { describe, expect, it } from 'vitest';
import { formatCadence, toneFromAvailability } from './monitor';

describe('formatCadence', () => {
	it('renders second-based cadences without conversion', () => {
		expect(formatCadence(45)).toBe('45s');
	});

	it('renders exact minute cadences without decimals', () => {
		expect(formatCadence(300)).toBe('5m');
	});
});

describe('toneFromAvailability', () => {
	it('marks strong availability as stable', () => {
		expect(toneFromAvailability(99.97)).toBe('stable');
	});

	it('marks marginal availability as watch', () => {
		expect(toneFromAvailability(99.2)).toBe('watch');
	});

	it('marks degraded availability as critical', () => {
		expect(toneFromAvailability(98.7)).toBe('critical');
	});
});
