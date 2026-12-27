import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_legal_document_style" AS ENUM('privacy', 'terms', 'cookies', 'plain');
  CREATE TYPE "public"."enum__pages_v_blocks_legal_document_style" AS ENUM('privacy', 'terms', 'cookies', 'plain');
  CREATE TABLE "pages_blocks_product_library" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar DEFAULT 'Autoverse',
  	"intro" varchar DEFAULT 'One library for your calls, chats and leads.',
  	"block_name" varchar
  );
  
  CREATE TABLE "legal_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_legal_document_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "pages_blocks_legal_document" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"style" "enum_pages_blocks_legal_document_style" DEFAULT 'plain',
  	"updated" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_product_library" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar DEFAULT 'Autoverse',
  	"intro" varchar DEFAULT 'One library for your calls, chats and leads.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_legal_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_legal_document_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_legal_document" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"style" "enum__pages_v_blocks_legal_document_style" DEFAULT 'plain',
  	"updated" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_contact_info" ADD COLUMN "booking_label" varchar DEFAULT 'Book a free call';
  ALTER TABLE "pages_blocks_contact_info" ADD COLUMN "topics_prompt" varchar DEFAULT 'What do you need? Pick one and your email to us starts with it.';
  ALTER TABLE "pages_blocks_story" ADD COLUMN "founders_label" varchar DEFAULT 'Founders, 2023';
  ALTER TABLE "_pages_v_blocks_contact_info" ADD COLUMN "booking_label" varchar DEFAULT 'Book a free call';
  ALTER TABLE "_pages_v_blocks_contact_info" ADD COLUMN "topics_prompt" varchar DEFAULT 'What do you need? Pick one and your email to us starts with it.';
  ALTER TABLE "_pages_v_blocks_story" ADD COLUMN "founders_label" varchar DEFAULT 'Founders, 2023';
  ALTER TABLE "site_settings" ADD COLUMN "legal_contact_name" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "legal_contact_address" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "legal_contact_phone" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "legal_contact_email" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "not_found_heading" varchar DEFAULT 'This page drifted out of orbit.';
  ALTER TABLE "site_settings" ADD COLUMN "not_found_text" varchar DEFAULT 'The link may be old, or the page may have moved.';
  ALTER TABLE "site_settings" ADD COLUMN "not_found_button_label" varchar DEFAULT 'Back to home';
  ALTER TABLE "pages_blocks_product_library" ADD CONSTRAINT "pages_blocks_product_library_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_paras" ADD CONSTRAINT "legal_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_legal_document_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_legal_document_sections" ADD CONSTRAINT "pages_blocks_legal_document_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_legal_document"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_legal_document" ADD CONSTRAINT "pages_blocks_legal_document_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_library" ADD CONSTRAINT "_pages_v_blocks_product_library_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_legal_paras_v" ADD CONSTRAINT "_legal_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_legal_document_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_legal_document_sections" ADD CONSTRAINT "_pages_v_blocks_legal_document_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_legal_document"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_legal_document" ADD CONSTRAINT "_pages_v_blocks_legal_document_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_product_library_order_idx" ON "pages_blocks_product_library" USING btree ("_order");
  CREATE INDEX "pages_blocks_product_library_parent_id_idx" ON "pages_blocks_product_library" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_product_library_path_idx" ON "pages_blocks_product_library" USING btree ("_path");
  CREATE INDEX "legal_paras_order_idx" ON "legal_paras" USING btree ("_order");
  CREATE INDEX "legal_paras_parent_id_idx" ON "legal_paras" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_legal_document_sections_order_idx" ON "pages_blocks_legal_document_sections" USING btree ("_order");
  CREATE INDEX "pages_blocks_legal_document_sections_parent_id_idx" ON "pages_blocks_legal_document_sections" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_legal_document_order_idx" ON "pages_blocks_legal_document" USING btree ("_order");
  CREATE INDEX "pages_blocks_legal_document_parent_id_idx" ON "pages_blocks_legal_document" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_legal_document_path_idx" ON "pages_blocks_legal_document" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_product_library_order_idx" ON "_pages_v_blocks_product_library" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_product_library_parent_id_idx" ON "_pages_v_blocks_product_library" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_product_library_path_idx" ON "_pages_v_blocks_product_library" USING btree ("_path");
  CREATE INDEX "_legal_paras_v_order_idx" ON "_legal_paras_v" USING btree ("_order");
  CREATE INDEX "_legal_paras_v_parent_id_idx" ON "_legal_paras_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_legal_document_sections_order_idx" ON "_pages_v_blocks_legal_document_sections" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_legal_document_sections_parent_id_idx" ON "_pages_v_blocks_legal_document_sections" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_legal_document_order_idx" ON "_pages_v_blocks_legal_document" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_legal_document_parent_id_idx" ON "_pages_v_blocks_legal_document" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_legal_document_path_idx" ON "_pages_v_blocks_legal_document" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_product_library" CASCADE;
  DROP TABLE "legal_paras" CASCADE;
  DROP TABLE "pages_blocks_legal_document_sections" CASCADE;
  DROP TABLE "pages_blocks_legal_document" CASCADE;
  DROP TABLE "_pages_v_blocks_product_library" CASCADE;
  DROP TABLE "_legal_paras_v" CASCADE;
  DROP TABLE "_pages_v_blocks_legal_document_sections" CASCADE;
  DROP TABLE "_pages_v_blocks_legal_document" CASCADE;
  ALTER TABLE "pages_blocks_contact_info" DROP COLUMN "booking_label";
  ALTER TABLE "pages_blocks_contact_info" DROP COLUMN "topics_prompt";
  ALTER TABLE "pages_blocks_story" DROP COLUMN "founders_label";
  ALTER TABLE "_pages_v_blocks_contact_info" DROP COLUMN "booking_label";
  ALTER TABLE "_pages_v_blocks_contact_info" DROP COLUMN "topics_prompt";
  ALTER TABLE "_pages_v_blocks_story" DROP COLUMN "founders_label";
  ALTER TABLE "site_settings" DROP COLUMN "legal_contact_name";
  ALTER TABLE "site_settings" DROP COLUMN "legal_contact_address";
  ALTER TABLE "site_settings" DROP COLUMN "legal_contact_phone";
  ALTER TABLE "site_settings" DROP COLUMN "legal_contact_email";
  ALTER TABLE "site_settings" DROP COLUMN "not_found_heading";
  ALTER TABLE "site_settings" DROP COLUMN "not_found_text";
  ALTER TABLE "site_settings" DROP COLUMN "not_found_button_label";
  DROP TYPE "public"."enum_pages_blocks_legal_document_style";
  DROP TYPE "public"."enum__pages_v_blocks_legal_document_style";`)
}
