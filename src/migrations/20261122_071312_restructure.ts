import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_service_areas_groups_tone" AS ENUM('o', 'k', 'c', 'peach', 'butter', 'mint', 'sky', 'lilac', 'rose');
  CREATE TYPE "public"."enum__pages_v_blocks_service_areas_groups_tone" AS ENUM('o', 'k', 'c', 'peach', 'butter', 'mint', 'sky', 'lilac', 'rose');
  CREATE TABLE "pages_blocks_about_short" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_service_areas_groups_areas_build" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_service_areas_groups_areas_tools" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_service_areas_groups_areas_proof" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_service_areas_groups_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"line" varchar
  );
  
  CREATE TABLE "pages_blocks_service_areas_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"tone" "enum_pages_blocks_service_areas_groups_tone" DEFAULT 'c'
  );
  
  CREATE TABLE "pages_blocks_service_areas_every_project" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_url" varchar
  );
  
  CREATE TABLE "pages_blocks_service_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"every_project_heading" varchar DEFAULT 'Part of every project',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_ways_to_work_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"model" varchar,
  	"text" varchar,
  	"best" varchar
  );
  
  CREATE TABLE "pages_blocks_ways_to_work" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_short" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_service_areas_groups_areas_build" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_service_areas_groups_areas_tools" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_service_areas_groups_areas_proof" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_service_areas_groups_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"line" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_service_areas_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"tone" "enum__pages_v_blocks_service_areas_groups_tone" DEFAULT 'c',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_service_areas_every_project" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_service_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"every_project_heading" varchar DEFAULT 'Part of every project',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_ways_to_work_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"model" varchar,
  	"text" varchar,
  	"best" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_ways_to_work" (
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
  
  ALTER TABLE "pages_blocks_hero_ring" ADD COLUMN "ring_heading" varchar;
  ALTER TABLE "pages_blocks_hero_ring" ADD COLUMN "ring_text" varchar;
  ALTER TABLE "pages_blocks_projects_grid" ADD COLUMN "featured_heading" varchar DEFAULT 'Featured case studies';
  ALTER TABLE "pages_blocks_projects_grid" ADD COLUMN "more_heading" varchar DEFAULT 'More projects';
  ALTER TABLE "pages_blocks_service_lines" ADD COLUMN "more_link_label" varchar;
  ALTER TABLE "pages_blocks_service_lines" ADD COLUMN "more_link_url" varchar;
  ALTER TABLE "_pages_v_blocks_hero_ring" ADD COLUMN "ring_heading" varchar;
  ALTER TABLE "_pages_v_blocks_hero_ring" ADD COLUMN "ring_text" varchar;
  ALTER TABLE "_pages_v_blocks_projects_grid" ADD COLUMN "featured_heading" varchar DEFAULT 'Featured case studies';
  ALTER TABLE "_pages_v_blocks_projects_grid" ADD COLUMN "more_heading" varchar DEFAULT 'More projects';
  ALTER TABLE "_pages_v_blocks_service_lines" ADD COLUMN "more_link_label" varchar;
  ALTER TABLE "_pages_v_blocks_service_lines" ADD COLUMN "more_link_url" varchar;
  ALTER TABLE "pages_blocks_about_short" ADD CONSTRAINT "pages_blocks_about_short_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_areas_groups_areas_build" ADD CONSTRAINT "pages_blocks_service_areas_groups_areas_build_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_areas_groups_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_areas_groups_areas_tools" ADD CONSTRAINT "pages_blocks_service_areas_groups_areas_tools_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_areas_groups_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_areas_groups_areas_proof" ADD CONSTRAINT "pages_blocks_service_areas_groups_areas_proof_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_areas_groups_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_areas_groups_areas" ADD CONSTRAINT "pages_blocks_service_areas_groups_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_areas_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_areas_groups" ADD CONSTRAINT "pages_blocks_service_areas_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_areas_every_project" ADD CONSTRAINT "pages_blocks_service_areas_every_project_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_areas" ADD CONSTRAINT "pages_blocks_service_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_ways_to_work_items" ADD CONSTRAINT "pages_blocks_ways_to_work_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_ways_to_work"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_ways_to_work" ADD CONSTRAINT "pages_blocks_ways_to_work_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_short" ADD CONSTRAINT "_pages_v_blocks_about_short_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_areas_groups_areas_build" ADD CONSTRAINT "_pages_v_blocks_service_areas_groups_areas_build_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_areas_groups_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_areas_groups_areas_tools" ADD CONSTRAINT "_pages_v_blocks_service_areas_groups_areas_tools_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_areas_groups_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_areas_groups_areas_proof" ADD CONSTRAINT "_pages_v_blocks_service_areas_groups_areas_proof_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_areas_groups_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_areas_groups_areas" ADD CONSTRAINT "_pages_v_blocks_service_areas_groups_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_areas_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_areas_groups" ADD CONSTRAINT "_pages_v_blocks_service_areas_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_areas_every_project" ADD CONSTRAINT "_pages_v_blocks_service_areas_every_project_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_areas" ADD CONSTRAINT "_pages_v_blocks_service_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_ways_to_work_items" ADD CONSTRAINT "_pages_v_blocks_ways_to_work_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_ways_to_work"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_ways_to_work" ADD CONSTRAINT "_pages_v_blocks_ways_to_work_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_about_short_order_idx" ON "pages_blocks_about_short" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_short_parent_id_idx" ON "pages_blocks_about_short" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_short_path_idx" ON "pages_blocks_about_short" USING btree ("_path");
  CREATE INDEX "pages_blocks_service_areas_groups_areas_build_order_idx" ON "pages_blocks_service_areas_groups_areas_build" USING btree ("_order");
  CREATE INDEX "pages_blocks_service_areas_groups_areas_build_parent_id_idx" ON "pages_blocks_service_areas_groups_areas_build" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_service_areas_groups_areas_tools_order_idx" ON "pages_blocks_service_areas_groups_areas_tools" USING btree ("_order");
  CREATE INDEX "pages_blocks_service_areas_groups_areas_tools_parent_id_idx" ON "pages_blocks_service_areas_groups_areas_tools" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_service_areas_groups_areas_proof_order_idx" ON "pages_blocks_service_areas_groups_areas_proof" USING btree ("_order");
  CREATE INDEX "pages_blocks_service_areas_groups_areas_proof_parent_id_idx" ON "pages_blocks_service_areas_groups_areas_proof" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_service_areas_groups_areas_order_idx" ON "pages_blocks_service_areas_groups_areas" USING btree ("_order");
  CREATE INDEX "pages_blocks_service_areas_groups_areas_parent_id_idx" ON "pages_blocks_service_areas_groups_areas" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_service_areas_groups_order_idx" ON "pages_blocks_service_areas_groups" USING btree ("_order");
  CREATE INDEX "pages_blocks_service_areas_groups_parent_id_idx" ON "pages_blocks_service_areas_groups" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_service_areas_every_project_order_idx" ON "pages_blocks_service_areas_every_project" USING btree ("_order");
  CREATE INDEX "pages_blocks_service_areas_every_project_parent_id_idx" ON "pages_blocks_service_areas_every_project" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_service_areas_order_idx" ON "pages_blocks_service_areas" USING btree ("_order");
  CREATE INDEX "pages_blocks_service_areas_parent_id_idx" ON "pages_blocks_service_areas" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_service_areas_path_idx" ON "pages_blocks_service_areas" USING btree ("_path");
  CREATE INDEX "pages_blocks_ways_to_work_items_order_idx" ON "pages_blocks_ways_to_work_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_ways_to_work_items_parent_id_idx" ON "pages_blocks_ways_to_work_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_ways_to_work_order_idx" ON "pages_blocks_ways_to_work" USING btree ("_order");
  CREATE INDEX "pages_blocks_ways_to_work_parent_id_idx" ON "pages_blocks_ways_to_work" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_ways_to_work_path_idx" ON "pages_blocks_ways_to_work" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_short_order_idx" ON "_pages_v_blocks_about_short" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_short_parent_id_idx" ON "_pages_v_blocks_about_short" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_short_path_idx" ON "_pages_v_blocks_about_short" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_service_areas_groups_areas_build_order_idx" ON "_pages_v_blocks_service_areas_groups_areas_build" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_service_areas_groups_areas_build_parent_id_idx" ON "_pages_v_blocks_service_areas_groups_areas_build" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_service_areas_groups_areas_tools_order_idx" ON "_pages_v_blocks_service_areas_groups_areas_tools" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_service_areas_groups_areas_tools_parent_id_idx" ON "_pages_v_blocks_service_areas_groups_areas_tools" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_service_areas_groups_areas_proof_order_idx" ON "_pages_v_blocks_service_areas_groups_areas_proof" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_service_areas_groups_areas_proof_parent_id_idx" ON "_pages_v_blocks_service_areas_groups_areas_proof" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_service_areas_groups_areas_order_idx" ON "_pages_v_blocks_service_areas_groups_areas" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_service_areas_groups_areas_parent_id_idx" ON "_pages_v_blocks_service_areas_groups_areas" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_service_areas_groups_order_idx" ON "_pages_v_blocks_service_areas_groups" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_service_areas_groups_parent_id_idx" ON "_pages_v_blocks_service_areas_groups" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_service_areas_every_project_order_idx" ON "_pages_v_blocks_service_areas_every_project" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_service_areas_every_project_parent_id_idx" ON "_pages_v_blocks_service_areas_every_project" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_service_areas_order_idx" ON "_pages_v_blocks_service_areas" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_service_areas_parent_id_idx" ON "_pages_v_blocks_service_areas" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_service_areas_path_idx" ON "_pages_v_blocks_service_areas" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_ways_to_work_items_order_idx" ON "_pages_v_blocks_ways_to_work_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_ways_to_work_items_parent_id_idx" ON "_pages_v_blocks_ways_to_work_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_ways_to_work_order_idx" ON "_pages_v_blocks_ways_to_work" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_ways_to_work_parent_id_idx" ON "_pages_v_blocks_ways_to_work" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_ways_to_work_path_idx" ON "_pages_v_blocks_ways_to_work" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_about_short" CASCADE;
  DROP TABLE "pages_blocks_service_areas_groups_areas_build" CASCADE;
  DROP TABLE "pages_blocks_service_areas_groups_areas_tools" CASCADE;
  DROP TABLE "pages_blocks_service_areas_groups_areas_proof" CASCADE;
  DROP TABLE "pages_blocks_service_areas_groups_areas" CASCADE;
  DROP TABLE "pages_blocks_service_areas_groups" CASCADE;
  DROP TABLE "pages_blocks_service_areas_every_project" CASCADE;
  DROP TABLE "pages_blocks_service_areas" CASCADE;
  DROP TABLE "pages_blocks_ways_to_work_items" CASCADE;
  DROP TABLE "pages_blocks_ways_to_work" CASCADE;
  DROP TABLE "_pages_v_blocks_about_short" CASCADE;
  DROP TABLE "_pages_v_blocks_service_areas_groups_areas_build" CASCADE;
  DROP TABLE "_pages_v_blocks_service_areas_groups_areas_tools" CASCADE;
  DROP TABLE "_pages_v_blocks_service_areas_groups_areas_proof" CASCADE;
  DROP TABLE "_pages_v_blocks_service_areas_groups_areas" CASCADE;
  DROP TABLE "_pages_v_blocks_service_areas_groups" CASCADE;
  DROP TABLE "_pages_v_blocks_service_areas_every_project" CASCADE;
  DROP TABLE "_pages_v_blocks_service_areas" CASCADE;
  DROP TABLE "_pages_v_blocks_ways_to_work_items" CASCADE;
  DROP TABLE "_pages_v_blocks_ways_to_work" CASCADE;
  ALTER TABLE "pages_blocks_hero_ring" DROP COLUMN "ring_heading";
  ALTER TABLE "pages_blocks_hero_ring" DROP COLUMN "ring_text";
  ALTER TABLE "pages_blocks_projects_grid" DROP COLUMN "featured_heading";
  ALTER TABLE "pages_blocks_projects_grid" DROP COLUMN "more_heading";
  ALTER TABLE "pages_blocks_service_lines" DROP COLUMN "more_link_label";
  ALTER TABLE "pages_blocks_service_lines" DROP COLUMN "more_link_url";
  ALTER TABLE "_pages_v_blocks_hero_ring" DROP COLUMN "ring_heading";
  ALTER TABLE "_pages_v_blocks_hero_ring" DROP COLUMN "ring_text";
  ALTER TABLE "_pages_v_blocks_projects_grid" DROP COLUMN "featured_heading";
  ALTER TABLE "_pages_v_blocks_projects_grid" DROP COLUMN "more_heading";
  ALTER TABLE "_pages_v_blocks_service_lines" DROP COLUMN "more_link_label";
  ALTER TABLE "_pages_v_blocks_service_lines" DROP COLUMN "more_link_url";
  DROP TYPE "public"."enum_pages_blocks_service_areas_groups_tone";
  DROP TYPE "public"."enum__pages_v_blocks_service_areas_groups_tone";`)
}
