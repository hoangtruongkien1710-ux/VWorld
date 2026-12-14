import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_news_category" ADD VALUE 'huong-nghiep';
  ALTER TYPE "public"."enum_news_category" ADD VALUE 'tuyen-sinh';
  ALTER TYPE "public"."enum__news_v_version_category" ADD VALUE 'huong-nghiep';
  ALTER TYPE "public"."enum__news_v_version_category" ADD VALUE 'tuyen-sinh';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "news" ALTER COLUMN "category" SET DATA TYPE text;
  DROP TYPE "public"."enum_news_category";
  CREATE TYPE "public"."enum_news_category" AS ENUM('hoat-dong-v-world-group', 'sinh-vien-tai-truong', 'sinh-vien-tai-doanh-nghiep');
  ALTER TABLE "news" ALTER COLUMN "category" SET DATA TYPE "public"."enum_news_category" USING "category"::"public"."enum_news_category";
  ALTER TABLE "_news_v" ALTER COLUMN "version_category" SET DATA TYPE text;
  DROP TYPE "public"."enum__news_v_version_category";
  CREATE TYPE "public"."enum__news_v_version_category" AS ENUM('hoat-dong-v-world-group', 'sinh-vien-tai-truong', 'sinh-vien-tai-doanh-nghiep');
  ALTER TABLE "_news_v" ALTER COLUMN "version_category" SET DATA TYPE "public"."enum__news_v_version_category" USING "version_category"::"public"."enum__news_v_version_category";`)
}
