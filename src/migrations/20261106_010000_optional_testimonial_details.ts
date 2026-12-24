import { sql, type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "pages_blocks_testimonials_home_testimonials"
      ALTER COLUMN "location" DROP NOT NULL;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  // PostgreSQL rejects rollback if reviews still have no location, preserving their data.
  await db.execute(sql`
    ALTER TABLE "pages_blocks_testimonials_home_testimonials"
      ALTER COLUMN "location" SET NOT NULL;
  `)
}
