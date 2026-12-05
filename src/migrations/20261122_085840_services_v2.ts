import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_services_hero_nodes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_services_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"primary_label" varchar,
  	"primary_url" varchar,
  	"secondary_label" varchar,
  	"secondary_url" varchar,
  	"centre" varchar DEFAULT 'OuterVerse',
  	"block_name" varchar
  );
  
  CREATE TABLE "sf_caps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_solution_finder_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"goal" varchar,
  	"summary" varchar,
  	"project_label" varchar,
  	"project_url" varchar,
  	"cta_label" varchar,
  	"cta_url" varchar
  );
  
  CREATE TABLE "pages_blocks_solution_finder" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_services_hero_nodes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_services_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"primary_label" varchar,
  	"primary_url" varchar,
  	"secondary_label" varchar,
  	"secondary_url" varchar,
  	"centre" varchar DEFAULT 'OuterVerse',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sf_caps_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_solution_finder_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"goal" varchar,
  	"summary" varchar,
  	"project_label" varchar,
  	"project_url" varchar,
  	"cta_label" varchar,
  	"cta_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_solution_finder" (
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
  
  ALTER TABLE "pages_blocks_services_hero_nodes" ADD CONSTRAINT "pages_blocks_services_hero_nodes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_services_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_services_hero" ADD CONSTRAINT "pages_blocks_services_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sf_caps" ADD CONSTRAINT "sf_caps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_solution_finder_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_solution_finder_options" ADD CONSTRAINT "pages_blocks_solution_finder_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_solution_finder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_solution_finder" ADD CONSTRAINT "pages_blocks_solution_finder_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_services_hero_nodes" ADD CONSTRAINT "_pages_v_blocks_services_hero_nodes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_services_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_services_hero" ADD CONSTRAINT "_pages_v_blocks_services_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sf_caps_v" ADD CONSTRAINT "_sf_caps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_solution_finder_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_solution_finder_options" ADD CONSTRAINT "_pages_v_blocks_solution_finder_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_solution_finder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_solution_finder" ADD CONSTRAINT "_pages_v_blocks_solution_finder_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_services_hero_nodes_order_idx" ON "pages_blocks_services_hero_nodes" USING btree ("_order");
  CREATE INDEX "pages_blocks_services_hero_nodes_parent_id_idx" ON "pages_blocks_services_hero_nodes" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_services_hero_order_idx" ON "pages_blocks_services_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_services_hero_parent_id_idx" ON "pages_blocks_services_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_services_hero_path_idx" ON "pages_blocks_services_hero" USING btree ("_path");
  CREATE INDEX "sf_caps_order_idx" ON "sf_caps" USING btree ("_order");
  CREATE INDEX "sf_caps_parent_id_idx" ON "sf_caps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_solution_finder_options_order_idx" ON "pages_blocks_solution_finder_options" USING btree ("_order");
  CREATE INDEX "pages_blocks_solution_finder_options_parent_id_idx" ON "pages_blocks_solution_finder_options" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_solution_finder_order_idx" ON "pages_blocks_solution_finder" USING btree ("_order");
  CREATE INDEX "pages_blocks_solution_finder_parent_id_idx" ON "pages_blocks_solution_finder" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_solution_finder_path_idx" ON "pages_blocks_solution_finder" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_services_hero_nodes_order_idx" ON "_pages_v_blocks_services_hero_nodes" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_services_hero_nodes_parent_id_idx" ON "_pages_v_blocks_services_hero_nodes" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_services_hero_order_idx" ON "_pages_v_blocks_services_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_services_hero_parent_id_idx" ON "_pages_v_blocks_services_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_services_hero_path_idx" ON "_pages_v_blocks_services_hero" USING btree ("_path");
  CREATE INDEX "_sf_caps_v_order_idx" ON "_sf_caps_v" USING btree ("_order");
  CREATE INDEX "_sf_caps_v_parent_id_idx" ON "_sf_caps_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_solution_finder_options_order_idx" ON "_pages_v_blocks_solution_finder_options" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_solution_finder_options_parent_id_idx" ON "_pages_v_blocks_solution_finder_options" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_solution_finder_order_idx" ON "_pages_v_blocks_solution_finder" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_solution_finder_parent_id_idx" ON "_pages_v_blocks_solution_finder" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_solution_finder_path_idx" ON "_pages_v_blocks_solution_finder" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_services_hero_nodes" CASCADE;
  DROP TABLE "pages_blocks_services_hero" CASCADE;
  DROP TABLE "sf_caps" CASCADE;
  DROP TABLE "pages_blocks_solution_finder_options" CASCADE;
  DROP TABLE "pages_blocks_solution_finder" CASCADE;
  DROP TABLE "_pages_v_blocks_services_hero_nodes" CASCADE;
  DROP TABLE "_pages_v_blocks_services_hero" CASCADE;
  DROP TABLE "_sf_caps_v" CASCADE;
  DROP TABLE "_pages_v_blocks_solution_finder_options" CASCADE;
  DROP TABLE "_pages_v_blocks_solution_finder" CASCADE;`)
}
