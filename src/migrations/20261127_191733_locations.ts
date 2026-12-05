import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_locations_items_flag" AS ENUM('in', 'gb', 'jo', 'ae');
  CREATE TYPE "public"."enum_pages_blocks_locations_items_landmark" AS ENUM('eye', 'burj', 'petra', 'bourse');
  CREATE TYPE "public"."enum__pages_v_blocks_locations_items_flag" AS ENUM('in', 'gb', 'jo', 'ae');
  CREATE TYPE "public"."enum__pages_v_blocks_locations_items_landmark" AS ENUM('eye', 'burj', 'petra', 'bourse');
  CREATE TABLE "pages_blocks_locations_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"city" varchar,
  	"region" varchar,
  	"country" varchar,
  	"flag" "enum_pages_blocks_locations_items_flag" DEFAULT 'in',
  	"landmark" "enum_pages_blocks_locations_items_landmark" DEFAULT 'eye',
  	"landmark_name" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "pages_blocks_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pill" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_locations_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"city" varchar,
  	"region" varchar,
  	"country" varchar,
  	"flag" "enum__pages_v_blocks_locations_items_flag" DEFAULT 'in',
  	"landmark" "enum__pages_v_blocks_locations_items_landmark" DEFAULT 'eye',
  	"landmark_name" varchar,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_locations" (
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
  
  ALTER TABLE "pages_blocks_locations_items" ADD CONSTRAINT "pages_blocks_locations_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_locations" ADD CONSTRAINT "pages_blocks_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_locations_items" ADD CONSTRAINT "_pages_v_blocks_locations_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_locations" ADD CONSTRAINT "_pages_v_blocks_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_locations_items_order_idx" ON "pages_blocks_locations_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_locations_items_parent_id_idx" ON "pages_blocks_locations_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_locations_order_idx" ON "pages_blocks_locations" USING btree ("_order");
  CREATE INDEX "pages_blocks_locations_parent_id_idx" ON "pages_blocks_locations" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_locations_path_idx" ON "pages_blocks_locations" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_locations_items_order_idx" ON "_pages_v_blocks_locations_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_locations_items_parent_id_idx" ON "_pages_v_blocks_locations_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_locations_order_idx" ON "_pages_v_blocks_locations" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_locations_parent_id_idx" ON "_pages_v_blocks_locations" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_locations_path_idx" ON "_pages_v_blocks_locations" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_locations_items" CASCADE;
  DROP TABLE "pages_blocks_locations" CASCADE;
  DROP TABLE "_pages_v_blocks_locations_items" CASCADE;
  DROP TABLE "_pages_v_blocks_locations" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_locations_items_flag";
  DROP TYPE "public"."enum_pages_blocks_locations_items_landmark";
  DROP TYPE "public"."enum__pages_v_blocks_locations_items_flag";
  DROP TYPE "public"."enum__pages_v_blocks_locations_items_landmark";`)
}
