import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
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
  CREATE INDEX "services_techs_logo_idx" ON "services_techs" USING btree ("logo_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "services_techs" CASCADE;
  ALTER TABLE "services" ALTER COLUMN "color" SET DATA TYPE text;
  ALTER TABLE "services" ALTER COLUMN "color" SET DEFAULT 'o'::text;
  DROP TYPE "public"."enum_services_color";
  CREATE TYPE "public"."enum_services_color" AS ENUM('o', 'k', 'c');
  ALTER TABLE "services" ALTER COLUMN "color" SET DEFAULT 'o'::"public"."enum_services_color";
  ALTER TABLE "services" ALTER COLUMN "color" SET DATA TYPE "public"."enum_services_color" USING "color"::"public"."enum_services_color";`)
}
