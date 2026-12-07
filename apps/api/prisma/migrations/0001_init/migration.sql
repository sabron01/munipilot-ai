-- Migration initiale du socle Project Manager (Commune de Tataouine)
-- Références : docs/architecture-technique.md §7.2, §7.3, §13

-- 1. app_users
CREATE TABLE "app_users" (
    "id" BIGSERIAL NOT NULL,
    "username" TEXT NOT NULL,
    "display_name" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "app_users_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "chk_app_users_role" CHECK ("role" IN ('admin', 'technical', 'finance', 'viewer')),
    CONSTRAINT "chk_app_users_username_len" CHECK (char_length(btrim("username")) BETWEEN 3 AND 60)
);

CREATE UNIQUE INDEX "app_users_username_key" ON "app_users"("username");
CREATE UNIQUE INDEX "uq_app_users_username_lower" ON "app_users"(LOWER("username"));

-- 2. app_sessions (21e table technique)
CREATE TABLE "app_sessions" (
    "id" BIGSERIAL NOT NULL,
    "user_id" BIGINT NOT NULL,
    "token_hash" TEXT NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expires_at" TIMESTAMPTZ NOT NULL,
    "revoked_at" TIMESTAMPTZ,
    "ip_address" TEXT,

    CONSTRAINT "app_sessions_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "fk_app_sessions_app_users" FOREIGN KEY ("user_id") REFERENCES "app_users"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "app_sessions_token_hash_key" ON "app_sessions"("token_hash");
CREATE INDEX "idx_app_sessions_user_id" ON "app_sessions"("user_id");
CREATE INDEX "idx_app_sessions_expires_at" ON "app_sessions"("expires_at");

-- 3. app_settings
CREATE TABLE "app_settings" (
    "id" BIGSERIAL NOT NULL,
    "group_key" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "label_fr" VARCHAR(160) NOT NULL,
    "label_ar" TEXT,
    "parent_id" BIGINT,
    "metadata" JSONB NOT NULL DEFAULT '{}',
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "is_system" BOOLEAN NOT NULL DEFAULT false,
    "created_by" BIGINT,
    "updated_by" BIGINT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "app_settings_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "chk_app_settings_group_key" CHECK (
        "group_key" IN (
            'project_category',
            'project_subcategory',
            'investment_family',
            'investment_category',
            'procedure_type',
            'technical_stage',
            'operational_status',
            'document_type_technical',
            'document_type_finance',
            'gis_symbol',
            'other_funding_origin'
        )
    ),
    CONSTRAINT "chk_app_settings_label_fr_len" CHECK (char_length(btrim("label_fr")) BETWEEN 1 AND 160),
    CONSTRAINT "fk_app_settings_parent" FOREIGN KEY ("parent_id") REFERENCES "app_settings"("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "fk_app_settings_created_by" FOREIGN KEY ("created_by") REFERENCES "app_users"("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "fk_app_settings_updated_by" FOREIGN KEY ("updated_by") REFERENCES "app_users"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "uq_app_settings_group_code" ON "app_settings"("group_key", "code");

-- 4. app_settings_history
CREATE TABLE "app_settings_history" (
    "id" BIGSERIAL NOT NULL,
    "setting_id" BIGINT NOT NULL,
    "group_key" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "before_data" JSONB,
    "after_data" JSONB,
    "user_id" BIGINT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "app_settings_history_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "chk_app_settings_history_action" CHECK ("action" IN ('created', 'updated', 'activated', 'deactivated')),
    CONSTRAINT "fk_app_settings_history_app_settings" FOREIGN KEY ("setting_id") REFERENCES "app_settings"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "fk_app_settings_history_app_users" FOREIGN KEY ("user_id") REFERENCES "app_users"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE INDEX "idx_app_settings_history_created_at" ON "app_settings_history"("created_at" DESC);

-- 5. app_settings_legacy
CREATE TABLE "app_settings_legacy" (
    "key" TEXT NOT NULL,
    "value" TEXT,
    "legacy_payload" JSONB,

    CONSTRAINT "app_settings_legacy_pkey" PRIMARY KEY ("key")
);

-- 6. projects
CREATE TABLE "projects" (
    "id" BIGSERIAL NOT NULL,
    "project_code" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "subcategory" TEXT,
    "investment_family" TEXT NOT NULL,
    "investment_category" TEXT,
    "initial_programming_year" INTEGER NOT NULL,
    "current_programming_year" INTEGER NOT NULL,
    "programming_date" DATE,
    "initial_cost" DECIMAL(18,3) NOT NULL DEFAULT 0,
    "updated_cost" DECIMAL(18,3) NOT NULL DEFAULT 0,
    "self_funding" DECIMAL(18,3) NOT NULL DEFAULT 0,
    "loan" DECIMAL(18,3) NOT NULL DEFAULT 0,
    "exceptional_aid" DECIMAL(18,3) NOT NULL DEFAULT 0,
    "unassigned_aid" DECIMAL(18,3) NOT NULL DEFAULT 0,
    "assigned_aid" DECIMAL(18,3) NOT NULL DEFAULT 0,
    "other_funding" DECIMAL(18,3) NOT NULL DEFAULT 0,
    "realized_resources" DECIMAL(18,3) NOT NULL DEFAULT 0,
    "other_funding_origin" TEXT,
    "other_funding_provider" VARCHAR(200),
    "awarded_amount" DECIMAL(15,3),
    "adjudication_residual_used" DECIMAL(15,3) NOT NULL DEFAULT 0,
    "physical_progress" DECIMAL(7,3) NOT NULL DEFAULT 0,
    "operational_status" TEXT NOT NULL DEFAULT 'not_started',
    "current_stage" TEXT,
    "start_date" DATE,
    "duration_months" INTEGER,
    "blocked_date" DATE,
    "blockage_reason" TEXT,
    "corrective_action" TEXT,
    "planned_resumption_date" DATE,
    "provisional_reception_date" DATE,
    "warranty_months" INTEGER,
    "definitive_reception_date" DATE,
    "final_payment_date" DATE,
    "closure_date" DATE,
    "procedure_type" TEXT,
    "last_update_date" DATE,
    "observations" TEXT,
    "legacy_id" TEXT,
    "legacy_version" TEXT,
    "legacy_payload" JSONB,
    "legacy_consumed_credits" DECIMAL(18,3),
    "imported_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "chk_projects_code_format" CHECK ("project_code" ~ '^PM-[0-9]{4}-[0-9]{4}$'),
    CONSTRAINT "chk_projects_title_len" CHECK (char_length(btrim("title")) BETWEEN 1 AND 300),
    CONSTRAINT "chk_projects_investment_family" CHECK ("investment_family" IN ('infrastructure', 'embellishment', 'material')),
    CONSTRAINT "chk_projects_investment_category" CHECK ("investment_category" IS NULL OR "investment_category" IN ('roads', 'public_lighting', 'sanitation', 'drinking_water')),
    CONSTRAINT "chk_projects_family_category_coherence" CHECK (
        ("investment_family" = 'infrastructure' AND "investment_category" IS NOT NULL)
        OR ("investment_family" <> 'infrastructure' AND "investment_category" IS NULL)
    ),
    CONSTRAINT "chk_projects_years" CHECK ("initial_programming_year" BETWEEN 2000 AND 2100 AND "current_programming_year" BETWEEN 2000 AND 2100),
    CONSTRAINT "chk_projects_costs_non_negative" CHECK (
        "initial_cost" >= 0
        AND "updated_cost" >= 0
        AND "self_funding" >= 0
        AND "loan" >= 0
        AND "exceptional_aid" >= 0
        AND "unassigned_aid" >= 0
        AND "assigned_aid" >= 0
        AND "other_funding" >= 0
        AND "realized_resources" >= 0
        AND "adjudication_residual_used" >= 0
        AND ("awarded_amount" IS NULL OR "awarded_amount" >= 0)
    ),
    CONSTRAINT "chk_projects_other_funding_origin" CHECK ("other_funding_origin" IS NULL OR "other_funding_origin" IN ('unknown', 'transferred_fund', 'other_non_transferred')),
    CONSTRAINT "chk_projects_physical_progress" CHECK ("physical_progress" >= 0 AND "physical_progress" <= 100),
    CONSTRAINT "chk_projects_operational_status" CHECK ("operational_status" IN ('not_started', 'in_progress', 'blocked', 'completed', 'cancelled')),
    CONSTRAINT "chk_projects_procedure_type" CHECK ("procedure_type" IS NULL OR "procedure_type" IN ('market', 'consultation')),
    CONSTRAINT "chk_projects_durations" CHECK (("duration_months" IS NULL OR "duration_months" >= 0) AND ("warranty_months" IS NULL OR "warranty_months" >= 0))
);

CREATE UNIQUE INDEX "uq_projects_project_code" ON "projects"("project_code");
CREATE INDEX "idx_projects_initial_programming_year" ON "projects"("initial_programming_year");
CREATE INDEX "idx_projects_operational_status" ON "projects"("operational_status");
CREATE INDEX "idx_projects_category_subcategory" ON "projects"("category", "subcategory");
CREATE INDEX "idx_projects_investment_family_category" ON "projects"("investment_family", "investment_category");

-- 7. project_responsibilities
CREATE TABLE "project_responsibilities" (
    "id" BIGSERIAL NOT NULL,
    "project_id" BIGINT NOT NULL,
    "user_id" BIGINT NOT NULL,
    "responsibility_role" TEXT NOT NULL,
    "assigned_by" BIGINT,
    "assigned_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "ended_at" TIMESTAMPTZ,

    CONSTRAINT "project_responsibilities_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "chk_project_responsibilities_role" CHECK ("responsibility_role" IN ('principal', 'surveyor', 'technical', 'financial', 'procurement', 'gis')),
    CONSTRAINT "fk_project_responsibilities_projects" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "fk_project_responsibilities_app_users" FOREIGN KEY ("user_id") REFERENCES "app_users"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "fk_project_responsibilities_assigned_by" FOREIGN KEY ("assigned_by") REFERENCES "app_users"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE INDEX "idx_project_responsibilities_project_role" ON "project_responsibilities"("project_id", "responsibility_role");
CREATE UNIQUE INDEX "uq_project_responsibilities_active" ON "project_responsibilities"("project_id", "responsibility_role") WHERE "active" = true;

-- 8. project_followups
CREATE TABLE "project_followups" (
    "id" BIGSERIAL NOT NULL,
    "project_id" BIGINT NOT NULL,
    "followup_date" DATE NOT NULL,
    "physical_progress" DECIMAL(7,3),
    "consumed_credits" DECIMAL(18,3),
    "current_stage" TEXT,
    "operational_status" TEXT,
    "blocked_date" DATE,
    "blockage_reason" TEXT,
    "corrective_action" TEXT,
    "planned_resumption_date" DATE,
    "observations" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "imported_at" TIMESTAMPTZ,

    CONSTRAINT "project_followups_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "chk_project_followups_progress" CHECK ("physical_progress" IS NULL OR ("physical_progress" >= 0 AND "physical_progress" <= 100)),
    CONSTRAINT "chk_project_followups_status" CHECK ("operational_status" IS NULL OR "operational_status" IN ('not_started', 'in_progress', 'blocked', 'completed', 'cancelled')),
    CONSTRAINT "fk_project_followups_projects" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX "idx_project_followups_project_date" ON "project_followups"("project_id", "followup_date" DESC);

-- 9. project_followup_documents
CREATE TABLE "project_followup_documents" (
    "id" BIGSERIAL NOT NULL,
    "followup_id" BIGINT NOT NULL,
    "original_filename" TEXT NOT NULL,
    "stored_filename" TEXT NOT NULL,
    "mime_type" TEXT NOT NULL,
    "file_size" BIGINT NOT NULL,
    "uploaded_by" BIGINT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "project_followup_documents_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "chk_project_followup_documents_size" CHECK ("file_size" > 0 AND "file_size" <= 20971520),
    CONSTRAINT "fk_project_followup_documents_project_followups" FOREIGN KEY ("followup_id") REFERENCES "project_followups"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "fk_project_followup_documents_app_users" FOREIGN KEY ("uploaded_by") REFERENCES "app_users"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- 10. project_payments
CREATE TABLE "project_payments" (
    "id" BIGSERIAL NOT NULL,
    "project_id" BIGINT NOT NULL,
    "payment_date" DATE NOT NULL,
    "amount" DECIMAL(18,3) NOT NULL,
    "payment_reference" VARCHAR(160),
    "document_type" TEXT,
    "observation" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "imported_at" TIMESTAMPTZ,

    CONSTRAINT "project_payments_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "chk_project_payments_amount" CHECK ("amount" > 0),
    CONSTRAINT "fk_project_payments_projects" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX "idx_project_payments_project_date" ON "project_payments"("project_id", "payment_date");

-- 11. project_payment_documents
CREATE TABLE "project_payment_documents" (
    "id" BIGSERIAL NOT NULL,
    "payment_id" BIGINT NOT NULL,
    "original_filename" TEXT NOT NULL,
    "stored_filename" TEXT NOT NULL,
    "mime_type" TEXT NOT NULL,
    "file_size" BIGINT NOT NULL,
    "uploaded_by" BIGINT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "project_payment_documents_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "chk_project_payment_documents_size" CHECK ("file_size" > 0 AND "file_size" <= 20971520),
    CONSTRAINT "fk_project_payment_documents_project_payments" FOREIGN KEY ("payment_id") REFERENCES "project_payments"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "fk_project_payment_documents_app_users" FOREIGN KEY ("uploaded_by") REFERENCES "app_users"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- 12. project_documents
CREATE TABLE "project_documents" (
    "id" BIGSERIAL NOT NULL,
    "project_id" BIGINT NOT NULL,
    "section" TEXT NOT NULL,
    "document_type" TEXT NOT NULL,
    "title" VARCHAR(300) NOT NULL,
    "reference_number" VARCHAR(160),
    "document_date" DATE,
    "original_filename" TEXT NOT NULL,
    "stored_filename" TEXT NOT NULL,
    "mime_type" TEXT NOT NULL,
    "file_size" BIGINT NOT NULL,
    "uploaded_by" BIGINT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "project_documents_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "chk_project_documents_section" CHECK ("section" IN ('technical', 'finance')),
    CONSTRAINT "chk_project_documents_size" CHECK ("file_size" > 0 AND "file_size" <= 20971520),
    CONSTRAINT "fk_project_documents_projects" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "fk_project_documents_app_users" FOREIGN KEY ("uploaded_by") REFERENCES "app_users"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "uq_project_documents_project_section_type" ON "project_documents"("project_id", "section", "document_type");

-- 13. project_geometries
CREATE TABLE "project_geometries" (
    "id" BIGSERIAL NOT NULL,
    "project_id" BIGINT NOT NULL,
    "geometry_type" TEXT NOT NULL,
    "geometry" JSONB NOT NULL,
    "label" VARCHAR(200) NOT NULL,
    "description" TEXT,
    "properties" JSONB NOT NULL DEFAULT '{}',
    "created_by" BIGINT,
    "updated_by" BIGINT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "project_geometries_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "chk_project_geometries_type" CHECK ("geometry_type" IN ('Point', 'LineString', 'Polygon')),
    CONSTRAINT "chk_project_geometries_label_len" CHECK (char_length(btrim("label")) BETWEEN 1 AND 200),
    CONSTRAINT "fk_project_geometries_projects" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "fk_project_geometries_created_by" FOREIGN KEY ("created_by") REFERENCES "app_users"("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "fk_project_geometries_updated_by" FOREIGN KEY ("updated_by") REFERENCES "app_users"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- 14. project_history
CREATE TABLE "project_history" (
    "id" BIGSERIAL NOT NULL,
    "project_id" BIGINT NOT NULL,
    "user_id" BIGINT,
    "event_type" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "before_data" JSONB,
    "after_data" JSONB,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "project_history_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "fk_project_history_projects" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "fk_project_history_app_users" FOREIGN KEY ("user_id") REFERENCES "app_users"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE INDEX "idx_project_history_project_created" ON "project_history"("project_id", "created_at" DESC);

-- 15. project_residual_sources (§13.15 : source_amount > 0)
CREATE TABLE "project_residual_sources" (
    "id" BIGSERIAL NOT NULL,
    "project_id" BIGINT NOT NULL,
    "source_type" TEXT NOT NULL,
    "source_amount" DECIMAL(15,3) NOT NULL,
    "available_amount" DECIMAL(15,3) NOT NULL,
    "status" TEXT NOT NULL,
    "decision" TEXT,
    "pv_reference" TEXT,
    "pv_date" DATE,
    "release_reason" TEXT,
    "released_at" TIMESTAMPTZ,
    "created_by" BIGINT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "project_residual_sources_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "chk_project_residual_sources_type" CHECK ("source_type" IN ('adjudication', 'final')),
    CONSTRAINT "chk_project_residual_sources_amount_pos" CHECK ("source_amount" > 0),
    CONSTRAINT "chk_project_residual_sources_available_range" CHECK ("available_amount" >= 0 AND "available_amount" <= "source_amount"),
    CONSTRAINT "chk_project_residual_sources_status" CHECK ("status" IN ('reserved', 'available', 'partially_reallocated', 'reallocated', 'exhausted')),
    CONSTRAINT "chk_project_residual_sources_decision" CHECK ("decision" IS NULL OR "decision" IN ('retain', 'release')),
    CONSTRAINT "fk_project_residual_sources_projects" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "fk_project_residual_sources_app_users" FOREIGN KEY ("created_by") REFERENCES "app_users"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "uq_project_residual_sources_project_type" ON "project_residual_sources"("project_id", "source_type");
CREATE INDEX "idx_project_residual_sources_status" ON "project_residual_sources"("status");
CREATE INDEX "idx_project_residual_sources_project_id" ON "project_residual_sources"("project_id");

-- 16. reallocation_batches
CREATE TABLE "reallocation_batches" (
    "id" BIGSERIAL NOT NULL,
    "reference" VARCHAR(40) NOT NULL,
    "pv_reference" VARCHAR(160) NOT NULL,
    "pv_date" DATE NOT NULL,
    "notes" TEXT,
    "status" TEXT NOT NULL DEFAULT 'validated',
    "total_amount" DECIMAL(15,3) NOT NULL,
    "created_by" BIGINT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "reallocation_batches_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "chk_reallocation_batches_ref_format" CHECK ("reference" ~ '^REA-[0-9]{4}-[0-9A-F]{8}$'),
    CONSTRAINT "chk_reallocation_batches_status" CHECK ("status" IN ('validated')),
    CONSTRAINT "chk_reallocation_batches_total_pos" CHECK ("total_amount" > 0),
    CONSTRAINT "fk_reallocation_batches_app_users" FOREIGN KEY ("created_by") REFERENCES "app_users"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "uq_reallocation_batches_reference" ON "reallocation_batches"("reference");

-- 17. reallocation_allocations
CREATE TABLE "reallocation_allocations" (
    "id" BIGSERIAL NOT NULL,
    "batch_id" BIGINT NOT NULL,
    "source_id" BIGINT NOT NULL,
    "beneficiary_project_id" BIGINT NOT NULL,
    "amount" DECIMAL(15,3) NOT NULL,
    "funder_name" VARCHAR(200),
    "funder_consent_reference" VARCHAR(160),
    "funder_consent_date" DATE,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "reallocation_allocations_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "chk_reallocation_allocations_amount_pos" CHECK ("amount" > 0),
    CONSTRAINT "fk_reallocation_allocations_reallocation_batches" FOREIGN KEY ("batch_id") REFERENCES "reallocation_batches"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "fk_reallocation_allocations_project_residual_sources" FOREIGN KEY ("source_id") REFERENCES "project_residual_sources"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "fk_reallocation_allocations_projects" FOREIGN KEY ("beneficiary_project_id") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE INDEX "idx_reallocation_allocations_source_id" ON "reallocation_allocations"("source_id");
CREATE INDEX "idx_reallocation_allocations_batch_id" ON "reallocation_allocations"("batch_id");
CREATE INDEX "idx_reallocation_allocations_beneficiary_id" ON "reallocation_allocations"("beneficiary_project_id");

-- Trigger d'interdiction d'auto-bénéfice sur reallocation_allocations (SP-TRV-07, §13.17)
CREATE OR REPLACE FUNCTION "prevent_reallocation_self_beneficiary"()
RETURNS TRIGGER AS $$
DECLARE
    v_source_project_id BIGINT;
BEGIN
    SELECT "project_id"
      INTO v_source_project_id
      FROM "project_residual_sources"
     WHERE "id" = NEW."source_id";

    IF v_source_project_id IS NOT NULL AND v_source_project_id = NEW."beneficiary_project_id" THEN
        RAISE EXCEPTION 'RESIDUAL_SELF_BENEFICIARY: a project (%) cannot benefit from its own residual source (%)',
            NEW."beneficiary_project_id", NEW."source_id";
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "trg_reallocation_allocations_no_self_beneficiary"
BEFORE INSERT OR UPDATE ON "reallocation_allocations"
FOR EACH ROW
EXECUTE FUNCTION "prevent_reallocation_self_beneficiary"();

-- 18. reallocation_batch_documents
CREATE TABLE "reallocation_batch_documents" (
    "id" BIGSERIAL NOT NULL,
    "batch_id" BIGINT NOT NULL,
    "original_filename" VARCHAR(255) NOT NULL,
    "stored_filename" VARCHAR(255) NOT NULL,
    "mime_type" VARCHAR(120) NOT NULL,
    "file_size" BIGINT NOT NULL,
    "uploaded_by" BIGINT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "reallocation_batch_documents_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "chk_reallocation_batch_documents_size" CHECK ("file_size" > 0 AND "file_size" <= 20971520),
    CONSTRAINT "fk_reallocation_batch_documents_reallocation_batches" FOREIGN KEY ("batch_id") REFERENCES "reallocation_batches"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "fk_reallocation_batch_documents_app_users" FOREIGN KEY ("uploaded_by") REFERENCES "app_users"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- 19. audit_logs
CREATE TABLE "audit_logs" (
    "id" BIGSERIAL NOT NULL,
    "user_id" BIGINT,
    "action" TEXT NOT NULL,
    "entity_type" TEXT NOT NULL,
    "entity_id" TEXT,
    "details" JSONB NOT NULL DEFAULT '{}',
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "fk_audit_logs_app_users" FOREIGN KEY ("user_id") REFERENCES "app_users"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE INDEX "idx_audit_logs_created_at" ON "audit_logs"("created_at" DESC);

-- 20. migration_runs
CREATE TABLE "migration_runs" (
    "id" BIGSERIAL NOT NULL,
    "source_name" TEXT NOT NULL,
    "source_checksum" TEXT,
    "started_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "finished_at" TIMESTAMPTZ,
    "rows_read" INTEGER NOT NULL DEFAULT 0,
    "rows_imported" INTEGER NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL,
    "details" JSONB NOT NULL DEFAULT '{}',

    CONSTRAINT "migration_runs_pkey" PRIMARY KEY ("id")
);

-- 21. project_budget_legacy_mapping
CREATE TABLE "project_budget_legacy_mapping" (
    "id" BIGSERIAL NOT NULL,
    "legacy_category" TEXT NOT NULL,
    "legacy_subcategory" TEXT,
    "target_category_code" TEXT,
    "target_subcategory_code" TEXT,
    "is_unmapped" BOOLEAN NOT NULL DEFAULT false,
    "created_by" BIGINT,
    "updated_by" BIGINT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "project_budget_legacy_mapping_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "fk_project_budget_legacy_mapping_created_by" FOREIGN KEY ("created_by") REFERENCES "app_users"("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "fk_project_budget_legacy_mapping_updated_by" FOREIGN KEY ("updated_by") REFERENCES "app_users"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "uq_project_budget_legacy_mapping_source"
    ON "project_budget_legacy_mapping"("legacy_category", COALESCE("legacy_subcategory", ''));
