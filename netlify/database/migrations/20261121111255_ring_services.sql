-- Generated from src/migrations/20261121_111255_ring_services.ts by scripts/export-netlify-migrations.mjs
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
  DROP TYPE "public"."enum__pages_v_blocks_hero_ring_cards_color";
