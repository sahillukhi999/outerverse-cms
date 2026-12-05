import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_site_settings_footer_locations_flag" AS ENUM('in', 'gb', 'jo', 'ae');
  CREATE TYPE "public"."enum_site_settings_footer_locations_landmark" AS ENUM('eye', 'burj', 'petra', 'bourse');
  CREATE TABLE "site_settings_footer_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"city" varchar NOT NULL,
  	"country" varchar,
  	"flag" "enum_site_settings_footer_locations_flag" DEFAULT 'in',
  	"landmark" "enum_site_settings_footer_locations_landmark" DEFAULT 'eye'
  );
  
  ALTER TABLE "site_settings_footer_locations" ADD CONSTRAINT "site_settings_footer_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_settings_footer_locations_order_idx" ON "site_settings_footer_locations" USING btree ("_order");
  CREATE INDEX "site_settings_footer_locations_parent_id_idx" ON "site_settings_footer_locations" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "site_settings_footer_locations" CASCADE;
  DROP TYPE "public"."enum_site_settings_footer_locations_flag";
  DROP TYPE "public"."enum_site_settings_footer_locations_landmark";`)
}
