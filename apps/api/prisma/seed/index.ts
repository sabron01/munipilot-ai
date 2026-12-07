import { hash } from "argon2";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const users = [
  ["admin", "Administrateur de test", "admin"],
  ["technical", "Service technique", "technical"],
  ["finance", "Service financier", "finance"],
  ["viewer", "Consultation seule", "viewer"],
] as const;
const groups = [
  "project_category",
  "project_subcategory",
  "investment_family",
  "investment_category",
  "procedure_type",
  "technical_stage",
  "operational_status",
  "document_type_technical",
  "document_type_finance",
  "gis_symbol",
  "other_funding_origin",
] as const;
const referenceValues: Array<{
  group_key: string;
  code: string;
  label_fr: string;
  label_ar: string;
  is_system: boolean;
  metadata?: object;
}> = [];
for (const [code, label_fr, label_ar] of [
  ["infrastructure", "Infrastructure", "البنية التحتية"],
  ["embellishment", "Embellissement", "التهيئة"],
  ["material", "Matériel", "المعدات"],
] as const)
  referenceValues.push({
    group_key: "investment_family",
    code,
    label_fr,
    label_ar,
    is_system: true,
  });
for (const [code, label_fr, label_ar] of [
  ["roads", "Routes et pistes", "الطرقات والمسالك"],
  ["public_lighting", "Éclairage public", "الإنارة العمومية"],
  ["sanitation", "Assainissement", "التطهير"],
  ["drinking_water", "Eau potable", "الماء الصالح للشراب"],
] as const)
  referenceValues.push({
    group_key: "investment_category",
    code,
    label_fr,
    label_ar,
    is_system: true,
  });
for (const [code, label_fr, label_ar] of [
  ["market", "Marché", "صفقة"],
  ["consultation", "Consultation", "استشارة"],
] as const)
  referenceValues.push({
    group_key: "procedure_type",
    code,
    label_fr,
    label_ar,
    is_system: true,
  });
for (const [code, label_fr, label_ar] of [
  ["not_started", "Non démarré", "لم تنطلق"],
  ["in_progress", "En cours", "جارية"],
  ["blocked", "Bloqué", "متوقفة"],
  ["completed", "Achevé", "منجزة"],
  ["cancelled", "Annulé", "ملغاة"],
] as const)
  referenceValues.push({
    group_key: "operational_status",
    code,
    label_fr,
    label_ar,
    is_system: true,
  });
for (const group_key of groups.filter(
  (group) =>
    ![
      "investment_family",
      "investment_category",
      "procedure_type",
      "operational_status",
    ].includes(group),
))
  referenceValues.push({
    group_key,
    code: "other",
    label_fr: "Autre",
    label_ar: "أخرى",
    is_system: false,
  });

async function main() {
  const seedPassword = process.env.SEED_PASSWORD;
  if (!seedPassword || seedPassword.length < 12)
    throw new Error(
      "Set SEED_PASSWORD to a unique password of at least 12 characters before seeding.",
    );
  for (const [username, display_name, role] of users) {
    const password_hash = await hash(seedPassword);
    await prisma.appUser.upsert({
      where: { username },
      create: { username, display_name, role, password_hash },
      update: { display_name, role, password_hash, is_active: true },
    });
  }
  for (const item of referenceValues) {
    const existing = await prisma.appSetting.findUnique({
      where: { group_key_code: { group_key: item.group_key, code: item.code } },
    });
    const row = await prisma.appSetting.upsert({
      where: { group_key_code: { group_key: item.group_key, code: item.code } },
      create: { ...item, metadata: item.metadata ?? {} },
      update: {
        label_fr: item.label_fr,
        label_ar: item.label_ar,
        is_system: item.is_system,
      },
    });
    await prisma.appSettingsHistory.create({
      data: {
        setting_id: row.id,
        group_key: item.group_key,
        code: item.code,
        action: existing ? "updated" : "created",
        before_data: existing ? { label_fr: existing.label_fr } : undefined,
        after_data: { label_fr: item.label_fr },
      },
    });
  }
  console.info(
    `Seed completed: ${users.length} test accounts and ${groups.length} reference groups.`,
  );
}
main()
  .finally(() => prisma.$disconnect())
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : "Seed failed");
    process.exitCode = 1;
  });
