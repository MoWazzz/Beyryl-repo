import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1786976938311 implements MigrationInterface {
    name = 'InitialSchema1786976938311'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "users" ("id" SERIAL NOT NULL, "organization_id" integer NOT NULL, "name" character varying(255) NOT NULL, "email" character varying(255) NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_97672ac88f789774dd47f7c8be" ON "users"  ("email") `);
        await queryRunner.query(`CREATE INDEX "IDX_21a659804ed7bf61eb91688dea" ON "users"  ("organization_id") `);
        await queryRunner.query(`CREATE TABLE "policies" ("id" SERIAL NOT NULL, "organization_id" integer NOT NULL, "name" character varying(255) NOT NULL, "description" text, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_603e09f183df0108d8695c57e28" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_99014cc37299138c942ad2db5b" ON "policies"  ("organization_id") `);
        await queryRunner.query(`CREATE TABLE "organizations" ("id" SERIAL NOT NULL, "name" character varying(255) NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_6b031fcd0863e3f6b44230163f9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_9b7ca6d30b94fef571cff87688" ON "organizations"  ("name") `);
        await queryRunner.query(`CREATE TABLE "policy_events" ("id" SERIAL NOT NULL, "policy_id" integer NOT NULL, "user_id" integer NOT NULL, "eventType" character varying(100) NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_3b397698e0cd824aacdf3a1799a" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_558308a0ce4ab34e42571408a7" ON "policy_events"  ("user_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_a2d3abaadc2869165ee92824ad" ON "policy_events"  ("policy_id") `);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "FK_21a659804ed7bf61eb91688dea7" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "policies" ADD CONSTRAINT "FK_99014cc37299138c942ad2db5b0" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "policy_events" ADD CONSTRAINT "FK_a2d3abaadc2869165ee92824ad5" FOREIGN KEY ("policy_id") REFERENCES "policies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "policy_events" ADD CONSTRAINT "FK_558308a0ce4ab34e42571408a7c" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "policy_events" DROP CONSTRAINT "FK_558308a0ce4ab34e42571408a7c"`);
        await queryRunner.query(`ALTER TABLE "policy_events" DROP CONSTRAINT "FK_a2d3abaadc2869165ee92824ad5"`);
        await queryRunner.query(`ALTER TABLE "policies" DROP CONSTRAINT "FK_99014cc37299138c942ad2db5b0"`);
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "FK_21a659804ed7bf61eb91688dea7"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_a2d3abaadc2869165ee92824ad"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_558308a0ce4ab34e42571408a7"`);
        await queryRunner.query(`DROP TABLE "policy_events"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_9b7ca6d30b94fef571cff87688"`);
        await queryRunner.query(`DROP TABLE "organizations"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_99014cc37299138c942ad2db5b"`);
        await queryRunner.query(`DROP TABLE "policies"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_21a659804ed7bf61eb91688dea"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_97672ac88f789774dd47f7c8be"`);
        await queryRunner.query(`DROP TABLE "users"`);
    }

}
