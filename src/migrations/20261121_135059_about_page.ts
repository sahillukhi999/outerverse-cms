import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_service_lines_items_tone" AS ENUM('o', 'k', 'c', 'peach', 'butter', 'mint', 'sky', 'lilac', 'rose');
  CREATE TYPE "public"."enum__pages_v_blocks_service_lines_items_tone" AS ENUM('o', 'k', 'c', 'peach', 'butter', 'mint', 'sky', 'lilac', 'rose');
  CREATE TABLE "pages_blocks_about_hero_badges" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_about_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"primary_button_label" varchar,
  	"primary_button_url" varchar,
  	"secondary_button_label" varchar,
  	"secondary_button_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_story_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_story_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar
  );
  
  CREATE TABLE "pages_blocks_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"tags_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_numbers_band_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_numbers_band_foot_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar
  );
  
  CREATE TABLE "pages_blocks_numbers_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"foot_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_service_lines_items_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar
  );
  
  CREATE TABLE "pages_blocks_service_lines_items_proof" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_service_lines_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"tone" "enum_pages_blocks_service_lines_items_tone" DEFAULT 'c',
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_service_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_principles_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"proof" varchar
  );
  
  CREATE TABLE "pages_blocks_principles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_chips_band_chips" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_chips_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"foot_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_featured_work" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"view_all_label" varchar,
  	"view_all_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_commitments_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_commitments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_hero_badges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"primary_button_label" varchar,
  	"primary_button_url" varchar,
  	"secondary_button_label" varchar,
  	"secondary_button_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_story_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_story_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"tags_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_numbers_band_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_numbers_band_foot_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_numbers_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"foot_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_service_lines_items_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_service_lines_items_proof" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_service_lines_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"tone" "enum__pages_v_blocks_service_lines_items_tone" DEFAULT 'c',
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_service_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_principles_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"proof" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_principles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_chips_band_chips" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_chips_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"foot_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_featured_work" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"view_all_label" varchar,
  	"view_all_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_commitments_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_commitments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_process_steps" ADD COLUMN "deliverables_label" varchar DEFAULT 'You get';
  ALTER TABLE "pages_blocks_contact_info_addresses" ADD COLUMN "note" varchar;
  ALTER TABLE "pages_blocks_contact_info" ADD COLUMN "phone_note" varchar;
  ALTER TABLE "_pages_v_blocks_process_steps" ADD COLUMN "deliverables_label" varchar DEFAULT 'You get';
  ALTER TABLE "_pages_v_blocks_contact_info_addresses" ADD COLUMN "note" varchar;
  ALTER TABLE "_pages_v_blocks_contact_info" ADD COLUMN "phone_note" varchar;
  ALTER TABLE "team" ADD COLUMN "focus" varchar;
  ALTER TABLE "team" ADD COLUMN "bio" varchar;
  ALTER TABLE "pages_blocks_about_hero_badges" ADD CONSTRAINT "pages_blocks_about_hero_badges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_hero" ADD CONSTRAINT "pages_blocks_about_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_story_paragraphs" ADD CONSTRAINT "pages_blocks_story_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_story_tags" ADD CONSTRAINT "pages_blocks_story_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_story" ADD CONSTRAINT "pages_blocks_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_numbers_band_items" ADD CONSTRAINT "pages_blocks_numbers_band_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_numbers_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_numbers_band_foot_tags" ADD CONSTRAINT "pages_blocks_numbers_band_foot_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_numbers_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_numbers_band" ADD CONSTRAINT "pages_blocks_numbers_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_lines_items_tags" ADD CONSTRAINT "pages_blocks_service_lines_items_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_lines_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_lines_items_proof" ADD CONSTRAINT "pages_blocks_service_lines_items_proof_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_lines_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_lines_items" ADD CONSTRAINT "pages_blocks_service_lines_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_lines" ADD CONSTRAINT "pages_blocks_service_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_principles_items" ADD CONSTRAINT "pages_blocks_principles_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_principles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_principles" ADD CONSTRAINT "pages_blocks_principles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_chips_band_chips" ADD CONSTRAINT "pages_blocks_chips_band_chips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_chips_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_chips_band" ADD CONSTRAINT "pages_blocks_chips_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_work" ADD CONSTRAINT "pages_blocks_featured_work_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_commitments_items" ADD CONSTRAINT "pages_blocks_commitments_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_commitments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_commitments" ADD CONSTRAINT "pages_blocks_commitments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_hero_badges" ADD CONSTRAINT "_pages_v_blocks_about_hero_badges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_hero" ADD CONSTRAINT "_pages_v_blocks_about_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_story_paragraphs" ADD CONSTRAINT "_pages_v_blocks_story_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_story_tags" ADD CONSTRAINT "_pages_v_blocks_story_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_story" ADD CONSTRAINT "_pages_v_blocks_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_numbers_band_items" ADD CONSTRAINT "_pages_v_blocks_numbers_band_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_numbers_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_numbers_band_foot_tags" ADD CONSTRAINT "_pages_v_blocks_numbers_band_foot_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_numbers_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_numbers_band" ADD CONSTRAINT "_pages_v_blocks_numbers_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_lines_items_tags" ADD CONSTRAINT "_pages_v_blocks_service_lines_items_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_lines_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_lines_items_proof" ADD CONSTRAINT "_pages_v_blocks_service_lines_items_proof_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_lines_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_lines_items" ADD CONSTRAINT "_pages_v_blocks_service_lines_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_lines" ADD CONSTRAINT "_pages_v_blocks_service_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_principles_items" ADD CONSTRAINT "_pages_v_blocks_principles_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_principles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_principles" ADD CONSTRAINT "_pages_v_blocks_principles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_chips_band_chips" ADD CONSTRAINT "_pages_v_blocks_chips_band_chips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_chips_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_chips_band" ADD CONSTRAINT "_pages_v_blocks_chips_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_work" ADD CONSTRAINT "_pages_v_blocks_featured_work_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_commitments_items" ADD CONSTRAINT "_pages_v_blocks_commitments_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_commitments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_commitments" ADD CONSTRAINT "_pages_v_blocks_commitments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_about_hero_badges_order_idx" ON "pages_blocks_about_hero_badges" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_hero_badges_parent_id_idx" ON "pages_blocks_about_hero_badges" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_hero_order_idx" ON "pages_blocks_about_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_hero_parent_id_idx" ON "pages_blocks_about_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_hero_path_idx" ON "pages_blocks_about_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_story_paragraphs_order_idx" ON "pages_blocks_story_paragraphs" USING btree ("_order");
  CREATE INDEX "pages_blocks_story_paragraphs_parent_id_idx" ON "pages_blocks_story_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_story_tags_order_idx" ON "pages_blocks_story_tags" USING btree ("_order");
  CREATE INDEX "pages_blocks_story_tags_parent_id_idx" ON "pages_blocks_story_tags" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_story_order_idx" ON "pages_blocks_story" USING btree ("_order");
  CREATE INDEX "pages_blocks_story_parent_id_idx" ON "pages_blocks_story" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_story_path_idx" ON "pages_blocks_story" USING btree ("_path");
  CREATE INDEX "pages_blocks_numbers_band_items_order_idx" ON "pages_blocks_numbers_band_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_numbers_band_items_parent_id_idx" ON "pages_blocks_numbers_band_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_numbers_band_foot_tags_order_idx" ON "pages_blocks_numbers_band_foot_tags" USING btree ("_order");
  CREATE INDEX "pages_blocks_numbers_band_foot_tags_parent_id_idx" ON "pages_blocks_numbers_band_foot_tags" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_numbers_band_order_idx" ON "pages_blocks_numbers_band" USING btree ("_order");
  CREATE INDEX "pages_blocks_numbers_band_parent_id_idx" ON "pages_blocks_numbers_band" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_numbers_band_path_idx" ON "pages_blocks_numbers_band" USING btree ("_path");
  CREATE INDEX "pages_blocks_service_lines_items_tags_order_idx" ON "pages_blocks_service_lines_items_tags" USING btree ("_order");
  CREATE INDEX "pages_blocks_service_lines_items_tags_parent_id_idx" ON "pages_blocks_service_lines_items_tags" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_service_lines_items_proof_order_idx" ON "pages_blocks_service_lines_items_proof" USING btree ("_order");
  CREATE INDEX "pages_blocks_service_lines_items_proof_parent_id_idx" ON "pages_blocks_service_lines_items_proof" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_service_lines_items_order_idx" ON "pages_blocks_service_lines_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_service_lines_items_parent_id_idx" ON "pages_blocks_service_lines_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_service_lines_order_idx" ON "pages_blocks_service_lines" USING btree ("_order");
  CREATE INDEX "pages_blocks_service_lines_parent_id_idx" ON "pages_blocks_service_lines" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_service_lines_path_idx" ON "pages_blocks_service_lines" USING btree ("_path");
  CREATE INDEX "pages_blocks_principles_items_order_idx" ON "pages_blocks_principles_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_principles_items_parent_id_idx" ON "pages_blocks_principles_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_principles_order_idx" ON "pages_blocks_principles" USING btree ("_order");
  CREATE INDEX "pages_blocks_principles_parent_id_idx" ON "pages_blocks_principles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_principles_path_idx" ON "pages_blocks_principles" USING btree ("_path");
  CREATE INDEX "pages_blocks_chips_band_chips_order_idx" ON "pages_blocks_chips_band_chips" USING btree ("_order");
  CREATE INDEX "pages_blocks_chips_band_chips_parent_id_idx" ON "pages_blocks_chips_band_chips" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_chips_band_order_idx" ON "pages_blocks_chips_band" USING btree ("_order");
  CREATE INDEX "pages_blocks_chips_band_parent_id_idx" ON "pages_blocks_chips_band" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_chips_band_path_idx" ON "pages_blocks_chips_band" USING btree ("_path");
  CREATE INDEX "pages_blocks_featured_work_order_idx" ON "pages_blocks_featured_work" USING btree ("_order");
  CREATE INDEX "pages_blocks_featured_work_parent_id_idx" ON "pages_blocks_featured_work" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_featured_work_path_idx" ON "pages_blocks_featured_work" USING btree ("_path");
  CREATE INDEX "pages_blocks_commitments_items_order_idx" ON "pages_blocks_commitments_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_commitments_items_parent_id_idx" ON "pages_blocks_commitments_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_commitments_order_idx" ON "pages_blocks_commitments" USING btree ("_order");
  CREATE INDEX "pages_blocks_commitments_parent_id_idx" ON "pages_blocks_commitments" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_commitments_path_idx" ON "pages_blocks_commitments" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_hero_badges_order_idx" ON "_pages_v_blocks_about_hero_badges" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_hero_badges_parent_id_idx" ON "_pages_v_blocks_about_hero_badges" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_hero_order_idx" ON "_pages_v_blocks_about_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_hero_parent_id_idx" ON "_pages_v_blocks_about_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_hero_path_idx" ON "_pages_v_blocks_about_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_story_paragraphs_order_idx" ON "_pages_v_blocks_story_paragraphs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_story_paragraphs_parent_id_idx" ON "_pages_v_blocks_story_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_story_tags_order_idx" ON "_pages_v_blocks_story_tags" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_story_tags_parent_id_idx" ON "_pages_v_blocks_story_tags" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_story_order_idx" ON "_pages_v_blocks_story" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_story_parent_id_idx" ON "_pages_v_blocks_story" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_story_path_idx" ON "_pages_v_blocks_story" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_numbers_band_items_order_idx" ON "_pages_v_blocks_numbers_band_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_numbers_band_items_parent_id_idx" ON "_pages_v_blocks_numbers_band_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_numbers_band_foot_tags_order_idx" ON "_pages_v_blocks_numbers_band_foot_tags" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_numbers_band_foot_tags_parent_id_idx" ON "_pages_v_blocks_numbers_band_foot_tags" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_numbers_band_order_idx" ON "_pages_v_blocks_numbers_band" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_numbers_band_parent_id_idx" ON "_pages_v_blocks_numbers_band" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_numbers_band_path_idx" ON "_pages_v_blocks_numbers_band" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_service_lines_items_tags_order_idx" ON "_pages_v_blocks_service_lines_items_tags" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_service_lines_items_tags_parent_id_idx" ON "_pages_v_blocks_service_lines_items_tags" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_service_lines_items_proof_order_idx" ON "_pages_v_blocks_service_lines_items_proof" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_service_lines_items_proof_parent_id_idx" ON "_pages_v_blocks_service_lines_items_proof" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_service_lines_items_order_idx" ON "_pages_v_blocks_service_lines_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_service_lines_items_parent_id_idx" ON "_pages_v_blocks_service_lines_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_service_lines_order_idx" ON "_pages_v_blocks_service_lines" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_service_lines_parent_id_idx" ON "_pages_v_blocks_service_lines" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_service_lines_path_idx" ON "_pages_v_blocks_service_lines" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_principles_items_order_idx" ON "_pages_v_blocks_principles_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_principles_items_parent_id_idx" ON "_pages_v_blocks_principles_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_principles_order_idx" ON "_pages_v_blocks_principles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_principles_parent_id_idx" ON "_pages_v_blocks_principles" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_principles_path_idx" ON "_pages_v_blocks_principles" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_chips_band_chips_order_idx" ON "_pages_v_blocks_chips_band_chips" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_chips_band_chips_parent_id_idx" ON "_pages_v_blocks_chips_band_chips" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_chips_band_order_idx" ON "_pages_v_blocks_chips_band" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_chips_band_parent_id_idx" ON "_pages_v_blocks_chips_band" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_chips_band_path_idx" ON "_pages_v_blocks_chips_band" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_featured_work_order_idx" ON "_pages_v_blocks_featured_work" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_featured_work_parent_id_idx" ON "_pages_v_blocks_featured_work" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_work_path_idx" ON "_pages_v_blocks_featured_work" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_commitments_items_order_idx" ON "_pages_v_blocks_commitments_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_commitments_items_parent_id_idx" ON "_pages_v_blocks_commitments_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_commitments_order_idx" ON "_pages_v_blocks_commitments" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_commitments_parent_id_idx" ON "_pages_v_blocks_commitments" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_commitments_path_idx" ON "_pages_v_blocks_commitments" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_about_hero_badges" CASCADE;
  DROP TABLE "pages_blocks_about_hero" CASCADE;
  DROP TABLE "pages_blocks_story_paragraphs" CASCADE;
  DROP TABLE "pages_blocks_story_tags" CASCADE;
  DROP TABLE "pages_blocks_story" CASCADE;
  DROP TABLE "pages_blocks_numbers_band_items" CASCADE;
  DROP TABLE "pages_blocks_numbers_band_foot_tags" CASCADE;
  DROP TABLE "pages_blocks_numbers_band" CASCADE;
  DROP TABLE "pages_blocks_service_lines_items_tags" CASCADE;
  DROP TABLE "pages_blocks_service_lines_items_proof" CASCADE;
  DROP TABLE "pages_blocks_service_lines_items" CASCADE;
  DROP TABLE "pages_blocks_service_lines" CASCADE;
  DROP TABLE "pages_blocks_principles_items" CASCADE;
  DROP TABLE "pages_blocks_principles" CASCADE;
  DROP TABLE "pages_blocks_chips_band_chips" CASCADE;
  DROP TABLE "pages_blocks_chips_band" CASCADE;
  DROP TABLE "pages_blocks_featured_work" CASCADE;
  DROP TABLE "pages_blocks_commitments_items" CASCADE;
  DROP TABLE "pages_blocks_commitments" CASCADE;
  DROP TABLE "_pages_v_blocks_about_hero_badges" CASCADE;
  DROP TABLE "_pages_v_blocks_about_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_story_paragraphs" CASCADE;
  DROP TABLE "_pages_v_blocks_story_tags" CASCADE;
  DROP TABLE "_pages_v_blocks_story" CASCADE;
  DROP TABLE "_pages_v_blocks_numbers_band_items" CASCADE;
  DROP TABLE "_pages_v_blocks_numbers_band_foot_tags" CASCADE;
  DROP TABLE "_pages_v_blocks_numbers_band" CASCADE;
  DROP TABLE "_pages_v_blocks_service_lines_items_tags" CASCADE;
  DROP TABLE "_pages_v_blocks_service_lines_items_proof" CASCADE;
  DROP TABLE "_pages_v_blocks_service_lines_items" CASCADE;
  DROP TABLE "_pages_v_blocks_service_lines" CASCADE;
  DROP TABLE "_pages_v_blocks_principles_items" CASCADE;
  DROP TABLE "_pages_v_blocks_principles" CASCADE;
  DROP TABLE "_pages_v_blocks_chips_band_chips" CASCADE;
  DROP TABLE "_pages_v_blocks_chips_band" CASCADE;
  DROP TABLE "_pages_v_blocks_featured_work" CASCADE;
  DROP TABLE "_pages_v_blocks_commitments_items" CASCADE;
  DROP TABLE "_pages_v_blocks_commitments" CASCADE;
  ALTER TABLE "pages_blocks_process_steps" DROP COLUMN "deliverables_label";
  ALTER TABLE "pages_blocks_contact_info_addresses" DROP COLUMN "note";
  ALTER TABLE "pages_blocks_contact_info" DROP COLUMN "phone_note";
  ALTER TABLE "_pages_v_blocks_process_steps" DROP COLUMN "deliverables_label";
  ALTER TABLE "_pages_v_blocks_contact_info_addresses" DROP COLUMN "note";
  ALTER TABLE "_pages_v_blocks_contact_info" DROP COLUMN "phone_note";
  ALTER TABLE "team" DROP COLUMN "focus";
  ALTER TABLE "team" DROP COLUMN "bio";
  DROP TYPE "public"."enum_pages_blocks_service_lines_items_tone";
  DROP TYPE "public"."enum__pages_v_blocks_service_lines_items_tone";`)
}
