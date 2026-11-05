import { sql, type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'
import { generateNKeysBetween } from 'payload/shared'

const collections = [
  { table: 'projects', sort: '"order" ASC NULLS LAST, "id" ASC' },
  { table: 'posts', sort: '"date" DESC, "id" DESC' },
  { table: 'gallery', sort: '"created_at" DESC, "id" DESC' },
  { table: 'categories', sort: '"created_at" DESC, "id" DESC' },
] as const

export async function up({ db }: MigrateUpArgs): Promise<void> {
  for (const { table, sort } of collections) {
    await db.execute(sql.raw(`ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "_order" varchar`))
    await db.execute(sql.raw(`CREATE INDEX IF NOT EXISTS "${table}__order_idx" ON "${table}" ("_order")`))

    // Only seed missing values. Re-running this migration preserves manual reordering.
    const existing = await db.execute(sql.raw(`SELECT "_order" FROM "${table}" WHERE "_order" IS NOT NULL ORDER BY "_order" DESC LIMIT 1`))
    const lastKey = (existing.rows[0] as { _order: string } | undefined)?._order ?? null
    const missing = await db.execute(sql.raw(`SELECT "id" FROM "${table}" WHERE "_order" IS NULL ORDER BY ${sort}`))
    const keys = generateNKeysBetween(lastKey, null, missing.rows.length)

    for (const [index, row] of missing.rows.entries()) {
      await db.execute(sql`UPDATE ${sql.identifier(table)} SET "_order" = ${keys[index]} WHERE "id" = ${(row as { id: number }).id} AND "_order" IS NULL`)
    }
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  for (const { table } of collections) {
    await db.execute(sql.raw(`DROP INDEX IF EXISTS "${table}__order_idx"`))
    await db.execute(sql.raw(`ALTER TABLE "${table}" DROP COLUMN IF EXISTS "_order"`))
  }
}
