CREATE TABLE "departmentss" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "departmentss_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"code" varchar(50) NOT NULL,
	"name" varchar(200) NOT NULL,
	"desc" varchar(255),
	"created-at" timestamp DEFAULT now() NOT NULL,
	"updated-at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "departmentss_code_unique" UNIQUE("code")
);

--> statement-breakpoint
CREATE TABLE "subjects" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "subjects_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"departmentId" integer NOT NULL,
	"name" varchar(200) NOT NULL,
	"code" varchar(50) NOT NULL,
	"desc" varchar(255),
	"created-at" timestamp DEFAULT now() NOT NULL,
	"updated-at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "subjects_code_unique" UNIQUE("code")
);
--> statement-breakpoint
ALTER TABLE "subjects" ADD CONSTRAINT "subjects_departmentId_departmentss_id_fk" FOREIGN KEY ("departmentId") REFERENCES "public"."departmentss"("id") ON DELETE restrict ON UPDATE no action;