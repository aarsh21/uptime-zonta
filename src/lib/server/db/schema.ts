import { index, integer, sqliteTable, text, uniqueIndex } from 'drizzle-orm/sqlite-core';

export const monitor = sqliteTable(
	'monitor',
	{
		id: text('id')
			.primaryKey()
			.$defaultFn(() => crypto.randomUUID()),
		name: text('name').notNull(),
		target: text('target').notNull(),
		method: text('method').notNull().default('GET'),
		intervalSeconds: integer('interval_seconds').notNull().default(60),
		timeoutMs: integer('timeout_ms').notNull().default(10000),
		expectedStatus: integer('expected_status').notNull().default(200),
		active: integer('active', { mode: 'boolean' }).notNull().default(true),
		createdAt: integer('created_at', { mode: 'timestamp_ms' })
			.notNull()
			.$defaultFn(() => new Date()),
		updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
			.notNull()
			.$defaultFn(() => new Date())
	},
	(table) => [uniqueIndex('monitor_name_idx').on(table.name)]
);

export const monitorCheck = sqliteTable(
	'monitor_check',
	{
		id: text('id')
			.primaryKey()
			.$defaultFn(() => crypto.randomUUID()),
		monitorId: text('monitor_id')
			.notNull()
			.references(() => monitor.id, { onDelete: 'cascade' }),
		status: integer('status'),
		latencyMs: integer('latency_ms'),
		success: integer('success', { mode: 'boolean' }).notNull(),
		error: text('error'),
		checkedAt: integer('checked_at', { mode: 'timestamp_ms' })
			.notNull()
			.$defaultFn(() => new Date())
	},
	(table) => [index('monitor_check_monitor_id_checked_at_idx').on(table.monitorId, table.checkedAt)]
);
