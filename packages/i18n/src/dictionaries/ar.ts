import type { I18nDictionary } from "../types";

export const arDictionary: I18nDictionary = {
  nav: {
    dashboard: "لوحة القيادة",
    projects: "المشاريع",
    documents: "الوثائق",
    map: "الخريطة",
    residuals: "الفوائض وإعادة التخصيص",
    meeting: "وضع الاجتماع",
    reports: "التقارير",
    settings: "الإعدادات",
    users: "حسابات المستخدمين",
    audit: "سجل التدقيق",
    logout: "تسجيل الخروج",
  },
  roles: {
    admin: "مدير النظام",
    technical: "المصلحة الفنية",
    finance: "المصلحة المالية",
    viewer: "اطلاع فقط",
  },
  operationalStatus: {
    not_started: "لم ينطلق",
    in_progress: "قيد الإنجاز",
    blocked: "معطل",
    completed: "منجز",
    cancelled: "ملغى",
  },
  errors: {
    AUTH_INVALID_CREDENTIALS: "اسم المستخدم أو كلمة المرور غير صحيحة.",
    AUTH_SESSION_EXPIRED: "انتهت صلاحية الجلسة. يرجى إعادة تسجيل الدخول.",
    AUTH_ACCOUNT_DISABLED: "حساب المستخدم هذا معطل.",
    AUTH_RATE_LIMITED:
      "عدد محاولات تسجيل الدخول مرتفع. يرجى الانتظار ثم إعادة المحاولة.",
    FORBIDDEN_ROLE: "صلاحيات هذا الحساب لا تسمح بهذه العملية.",
    FORBIDDEN_SECTION: "هذا القسم غير متاح لصلاحيات حسابك.",
    FORBIDDEN_FIELD: "حقل أو أكثر خارج نطاق صلاحيات هذا الحساب.",

    PROJECT_NOT_FOUND: "المشروع المطلوب غير موجود.",
    PROJECT_TITLE_REQUIRED: "عنوان المشروع إجباري.",
    PROJECT_BUDGET_CHAPTER_REQUIRED: "الباب الميزاني إجباري.",
    PROJECT_BUDGET_CHAPTER_INVALID:
      "الباب الميزاني المختار غير نشط أو غير معروف.",
    PROJECT_BUDGET_PARAGRAPH_MISMATCH:
      "الفقرة الميزانية لا تنتمي إلى الباب المختار.",
    PROJECT_FAMILY_REQUIRED: "صنف الاستثمار إجباري.",
    PROJECT_FAMILY_INVALID: "صنف الاستثمار المختار غير نشط أو غير معروف.",
    PROJECT_CATEGORY_REQUIRED: "فئة الاستثمار إجبارية لمشاريع البنية التحتية.",
    PROJECT_CATEGORY_NOT_ALLOWED:
      "فئة الاستثمار غير مسموح بها خارج البنية التحتية.",
    PROJECT_INITIAL_COST_INVALID:
      "الكلفة الأولية يجب أن تكون رقما يساوي أو يفوق الصفر.",
    PROJECT_PRINCIPAL_REQUIRED: "تعيين مسؤول رئيسي نشط إجباري.",
    PROJECT_CODE_CONFLICT: "تعارض عند توليد رمز المشروع. يرجى إعادة المحاولة.",
    PROJECT_HAS_DEPENDENCIES:
      "تعذر حذف المشروع لوجود فائض أو إعادة تخصيص مرتبطة به.",

    FOLLOWUP_DATE_REQUIRED: "تاريخ المتابعة إجباري.",
    FOLLOWUP_ATTACHMENT_LIMIT: "لا يمكن تجاوز عشرة مرفقات في المتابعة الواحدة.",
    FILE_TOO_LARGE: "يتجاوز حجم الملف الحد الأقصى المسموح به (20 ميغابايت).",
    FILE_TYPE_NOT_ALLOWED: "صيغة هذا الملف غير مسموح بها.",
    FILE_CONTENT_MISMATCH: "محتوى الملف لا يطابق الصيغة المعلنة.",

    PAYMENT_AMOUNT_INVALID: "مبلغ الدفعة يجب أن يكون موجبا تماما.",
    PAYMENT_DATE_REQUIRED: "تاريخ الدفعة إجباري.",
    PAYMENT_NOT_FOUND: "الدفعة المطلوبة غير موجودة لهذا المشروع.",

    CLOSEOUT_NOT_CONSULTATION: "الختم المبسط مخصص للاستشارات فقط.",
    CLOSEOUT_DATE_REQUIRED: "تاريخ الختم إجباري.",
    CLOSEOUT_BEFORE_PAYMENT: "لا يمكن أن يسبق تاريخ الختم تاريخ آخر دفعة.",
    CLOSEOUT_PAYMENT_DATE_REQUIRED: "لا يوجد تاريخ دفع متاح لختم هذا المشروع.",

    RESIDUAL_INITIAL_NOT_POSITIVE: "المبلغ الأولي يجب أن يكون موجبا تماما.",
    RESIDUAL_AWARDED_EXCEEDS_INITIAL:
      "مبلغ الإسناد لا يمكن أن يتجاوز المبلغ الأولي.",
    RESIDUAL_COMPLEMENT_EXCEEDS:
      "المبلغ التكميلي المستعمل لا يمكن أن يتجاوز الفائض المتاح.",
    RESIDUAL_COMPLEMENT_NEGATIVE:
      "المبلغ التكميلي المستعمل لا يمكن أن يكون سالبا.",
    RESIDUAL_ORIGIN_LOCKED: "تمت إعادة تخصيص هذا الفائض ولا يمكن تعديل مصدره.",
    RESIDUAL_PV_REQUIRED: "مرجع وتاريخ المحضر إجباريان للتحرير الفوري.",
    RESIDUAL_SOURCE_NOT_AVAILABLE: "مصدر الفائض هذا غير متاح.",
    RESIDUAL_AVAILABLE_EXCEEDED:
      "المبلغ المطلوب يتجاوز الرصيد المتاح في المصدر.",
    RESIDUAL_SELF_BENEFICIARY: "لا يمكن للمشروع الاستفادة من فائضه الخاص.",
    RESIDUAL_FUNDER_CONSENT_REQUIRED:
      "موافقة الممول الكاملة إجبارية للأموال المحولة.",
    BATCH_PV_REQUIRED: "مرجع المحضر وتاريخه إجباريان لدفعة إعادة التخصيص.",
    BATCH_ALLOCATION_REQUIRED: "يجب أن تتضمن الدفعة سطر تخصيص واحدا على الأقل.",
    BATCH_ALLOCATION_INVALID: "سطر تخصيص غير مكتمل أو بمبلغ غير موجب.",
    BATCH_NOT_FOUND: "دفعة إعادة التخصيص المطلوبة غير موجودة.",

    DOCUMENT_TYPE_DUPLICATE: "توجد وثيقة من هذا النوع مسبقا لهذا المشروع.",
    DOCUMENT_TYPE_INVALID: "نوع الوثيقة غير موجود أو غير نشط في المرجع.",
    DOCUMENT_NOT_FOUND: "الوثيقة المطلوبة غير موجودة.",
    DOCUMENT_FILE_MISSING: "الملف المرتبط غير موجود في وحدة التخزين.",

    GEOMETRY_LABEL_REQUIRED:
      "تسمية المعلم الجغرافي إجبارية ولا تتجاوز 200 حرف.",
    GEOMETRY_INVALID: "الشكل الجغرافي غير صالح أو غير متوافق مع نوعه.",

    SETTING_CODE_CONFLICT: "هذا الرمز موجود مسبقا في هذا القسم.",
    SETTING_SYSTEM_PROTECTED: "لا يمكن تعطيل قيمة نظامية.",
    SETTING_PARENT_REQUIRED: "يجب اختيار باب ميزاني أصلي نشط.",
    SETTING_CHILD_ACTIVE: "لا يمكن تعطيل هذا الباب لوجود فقرات نشطة مرتبطة به.",
    SETTING_GROUP_INVALID: "قسم الإعدادات غير معروف.",
    USER_PASSWORD_TOO_SHORT: "كلمة المرور يجب أن تحتوي على 12 حرفا على الأقل.",
    USER_USERNAME_CONFLICT: "اسم المستخدم هذا مستعمل مسبقا.",
    USER_ROLE_INVALID: "صلاحية المستخدم غير معروفة.",

    VALIDATION_FAILED: "البيانات المرسلة غير مطابقة للشروط المطلوبة.",
    RESOURCE_NOT_FOUND: "المورد المطلوب غير موجود.",
    INTERNAL_ERROR: "حدث خطأ داخلي. يرجى تزويد الدعم برمز الحادث.",
    DATABASE_UNAVAILABLE: "خدمة قاعدة البيانات غير متوفرة حاليا.",
  },
  auth: {
    loginTitle: "تسجيل الدخول",
    username: "اسم المستخدم",
    password: "كلمة المرور",
    signIn: "دخول",
    signingIn: "جاري تسجيل الدخول...",
    sessionExpired: "انتهت صلاحية الجلسة. يرجى إعادة تسجيل الدخول.",
    loggedOut: "تم تسجيل الخروج بنجاح.",
    invalidCredentials: "اسم المستخدم أو كلمة المرور غير صحيحة.",
    accountDisabled: "حساب المستخدم هذا معطل.",
    rateLimited: "عدد محاولات مرتفع. يرجى المحاولة لاحقا.",
    forbidden: "دخول غير مسموح به.",
  },
};
