import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_pages_blocks_legal_document_style" ADD VALUE 'deletion' BEFORE 'plain';
  ALTER TYPE "public"."enum__pages_v_blocks_legal_document_style" ADD VALUE 'deletion' BEFORE 'plain';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_legal_document" ALTER COLUMN "style" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_legal_document" ALTER COLUMN "style" SET DEFAULT 'plain'::text;
  DROP TYPE "public"."enum_pages_blocks_legal_document_style";
  CREATE TYPE "public"."enum_pages_blocks_legal_document_style" AS ENUM('privacy', 'terms', 'cookies', 'plain');
  ALTER TABLE "pages_blocks_legal_document" ALTER COLUMN "style" SET DEFAULT 'plain'::"public"."enum_pages_blocks_legal_document_style";
  ALTER TABLE "pages_blocks_legal_document" ALTER COLUMN "style" SET DATA TYPE "public"."enum_pages_blocks_legal_document_style" USING "style"::"public"."enum_pages_blocks_legal_document_style";
  ALTER TABLE "_pages_v_blocks_legal_document" ALTER COLUMN "style" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_legal_document" ALTER COLUMN "style" SET DEFAULT 'plain'::text;
  DROP TYPE "public"."enum__pages_v_blocks_legal_document_style";
  CREATE TYPE "public"."enum__pages_v_blocks_legal_document_style" AS ENUM('privacy', 'terms', 'cookies', 'plain');
  ALTER TABLE "_pages_v_blocks_legal_document" ALTER COLUMN "style" SET DEFAULT 'plain'::"public"."enum__pages_v_blocks_legal_document_style";
  ALTER TABLE "_pages_v_blocks_legal_document" ALTER COLUMN "style" SET DATA TYPE "public"."enum__pages_v_blocks_legal_document_style" USING "style"::"public"."enum__pages_v_blocks_legal_document_style";`)
}
