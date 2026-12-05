import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_services_icon" AS ENUM('ai', 'ml', 'vision', 'agents', 'agenticOs', 'crm', 'erp', 'web', 'frontend', 'backend', 'devops', 'mobile', 'design', 'database', 'shield', 'chart', 'chat', 'mail', 'cloud', 'cart', 'cube');
  CREATE TYPE "public"."enum_services_color" AS ENUM('o', 'k', 'c');
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"icon" "enum_services_icon" DEFAULT 'ai',
  	"color" "enum_services_color" DEFAULT 'o',
  	"custom_logo_id" integer,
  	"order" numeric DEFAULT 10,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "pages_blocks_hero_ring_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_hero_ring_cards" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_hero_ring_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_ring_cards" CASCADE;
  ALTER TABLE "pages_rels" ADD COLUMN "services_id" integer;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "services_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "services_id" integer;
  ALTER TABLE "services" ADD CONSTRAINT "services_custom_logo_id_media_id_fk" FOREIGN KEY ("custom_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "services_custom_logo_idx" ON "services" USING btree ("custom_logo_id");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_rels_services_id_idx" ON "pages_rels" USING btree ("services_id");
  CREATE INDEX "_pages_v_rels_services_id_idx" ON "_pages_v_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  DROP TYPE "public"."enum_pages_blocks_hero_ring_cards_kind";
  DROP TYPE "public"."enum_pages_blocks_hero_ring_cards_color";
  DROP TYPE "public"."enum__pages_v_blocks_hero_ring_cards_kind";
  DROP TYPE "public"."enum__pages_v_blocks_hero_ring_cards_color";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_hero_ring_cards_kind" AS ENUM('image', 'text', 'logo');
  CREATE TYPE "public"."enum_pages_blocks_hero_ring_cards_color" AS ENUM('o', 'k', 'c');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_ring_cards_kind" AS ENUM('image', 'text', 'logo');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_ring_cards_color" AS ENUM('o', 'k', 'c');
  CREATE TABLE "pages_blocks_hero_ring_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_pages_blocks_hero_ring_cards_kind" DEFAULT 'image',
  	"hover_label" varchar,
  	"image_id" integer,
  	"small_text" varchar DEFAULT 'Practice',
  	"big_text" varchar,
  	"color" "enum_pages_blocks_hero_ring_cards_color" DEFAULT 'o'
  );
  
  CREATE TABLE "_pages_v_blocks_hero_ring_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__pages_v_blocks_hero_ring_cards_kind" DEFAULT 'image',
  	"hover_label" varchar,
  	"image_id" integer,
  	"small_text" varchar DEFAULT 'Practice',
  	"big_text" varchar,
  	"color" "enum__pages_v_blocks_hero_ring_cards_color" DEFAULT 'o',
  	"_uuid" varchar
  );
  
  ALTER TABLE "services" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "services" CASCADE;
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_services_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_services_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_services_fk";
  
  DROP INDEX "pages_rels_services_id_idx";
  DROP INDEX "_pages_v_rels_services_id_idx";
  DROP INDEX "payload_locked_documents_rels_services_id_idx";
  ALTER TABLE "pages_blocks_hero_ring_cards" ADD CONSTRAINT "pages_blocks_hero_ring_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_ring_cards" ADD CONSTRAINT "pages_blocks_hero_ring_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_ring"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_ring_cards" ADD CONSTRAINT "_pages_v_blocks_hero_ring_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_ring_cards" ADD CONSTRAINT "_pages_v_blocks_hero_ring_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero_ring"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_ring_cards_order_idx" ON "pages_blocks_hero_ring_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_ring_cards_parent_id_idx" ON "pages_blocks_hero_ring_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_ring_cards_image_idx" ON "pages_blocks_hero_ring_cards" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_hero_ring_cards_order_idx" ON "_pages_v_blocks_hero_ring_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_ring_cards_parent_id_idx" ON "_pages_v_blocks_hero_ring_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_ring_cards_image_idx" ON "_pages_v_blocks_hero_ring_cards" USING btree ("image_id");
  ALTER TABLE "pages_rels" DROP COLUMN "services_id";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "services_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "services_id";
  DROP TYPE "public"."enum_services_icon";
  DROP TYPE "public"."enum_services_color";`)
}
