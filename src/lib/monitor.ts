export const demoMonitors = [
	{
		name: 'API Gateway',
		target: 'https://status.example.com/api/health',
		cadenceSeconds: 30,
		latencyMs: 182,
		availability: 99.982,
		incidents: 0
	},
	{
		name: 'Checkout Flow',
		target: 'https://status.example.com/checkout/ping',
		cadenceSeconds: 45,
		latencyMs: 244,
		availability: 99.741,
		incidents: 1
	},
	{
		name: 'Webhook Intake',
		target: 'https://status.example.com/hooks/ready',
		cadenceSeconds: 60,
		latencyMs: 128,
		availability: 98.912,
		incidents: 3
	}
] as const;

export function formatCadence(seconds: number) {
	if (seconds < 60) return `${seconds}s`;
	if (seconds % 60 === 0) return `${seconds / 60}m`;

	return `${(seconds / 60).toFixed(1)}m`;
}

export function toneFromAvailability(rate: number) {
	if (rate >= 99.95) return 'stable';
	if (rate >= 99) return 'watch';

	return 'critical';
}
