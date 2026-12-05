-- Generated from src/migrations/20261121_112922_service_cards.ts by scripts/export-netlify-migrations.mjs
ALTER TYPE "public"."enum_services_color" ADD VALUE 'peach';
  ALTER TYPE "public"."enum_services_color" ADD VALUE 'butter';
  ALTER TYPE "public"."enum_services_color" ADD VALUE 'mint';
  ALTER TYPE "public"."enum_services_color" ADD VALUE 'sky';
  ALTER TYPE "public"."enum_services_color" ADD VALUE 'lilac';
  ALTER TYPE "public"."enum_services_color" ADD VALUE 'rose';
  CREATE TABLE "services_techs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"logo_id" integer NOT NULL
  );
  
  ALTER TABLE "services_techs" ADD CONSTRAINT "services_techs_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_techs" ADD CONSTRAINT "services_techs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "services_techs_order_idx" ON "services_techs" USING btree ("_order");
  CREATE INDEX "services_techs_parent_id_idx" ON "services_techs" USING btree ("_parent_id");
  CREATE INDEX "services_techs_logo_idx" ON "services_techs" USING btree ("logo_id");
