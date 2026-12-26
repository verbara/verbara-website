/**
 * Translation strings for the Verbara marketing site.
 *
 * Three locales must remain in PERFECT key parity:
 *   - es-419 (default, baseline)
 *   - en-US
 *   - pt-BR
 *
 * If you add a key to one locale, add it to ALL THREE in the same shape.
 * A future CI gate will enforce this (mirroring Verbara.Platform.Web's
 * i18n parity check).
 */

export type Locale = 'es-419' | 'en-US' | 'pt-BR';
export const LOCALES: readonly Locale[] = ['es-419', 'en-US', 'pt-BR'];
export const DEFAULT_LOCALE: Locale = 'es-419';

export interface Messages {
  meta: {
    site_title: string;
    site_description: string;
  };
  nav: {
    pricing: string;
    developer_license: string;
    github: string;
    solutions: string;
    solutions_cc: string;
    solutions_voiceai: string;
    solutions_omnichannel: string;
    solutions_programmable_telephony: string;
    solutions_all: string;
  };
  footer: {
    tagline: string;
    column_resources: string;
    resources_contact_sales: string;
    column_legal: string;
    legal_eula: string;
    legal_privacy: string;
    legal_terms: string;
    copyright: string;
    trademark: string;
    column_solutions: string;
    column_stack: string;        // replaces column_product semantically (renamed in F.3)
    solutions_cc: string;
    solutions_voiceai: string;
    solutions_omnichannel: string;
    solutions_programmable_telephony: string;
  };
  landing: {
    hero_title: string;
    hero_subtitle: string;
    cta_developer: string;
    cta_pricing: string;
    why_title: string;
    why_subtitle: string;
    why_b1_title: string;
    why_b1_body: string;
    why_b2_title: string;
    why_b2_body: string;
    why_b3_title: string;
    why_b3_body: string;
    stack_title: string;
    stack_subtitle: string;
    stack_role_sdk: string;
    stack_role_web: string;
    stack_role_platform: string;
    stack_role_pro: string;
  };
  home: {
    // Hero (§7.1.1)
    hero_eyebrow: string;
    hero_h1_pre: string;
    hero_h1_accent: string;
    hero_sub: string;
    hero_cta_primary: string;
    hero_cta_secondary: string;
    hero_cta_dev_license: string;
    hero_trust_packages: string;
    hero_trust_tests: string;
    hero_trust_vulns: string;
    hero_trust_oss: string;
    hero_trust_signed: string;
    solutions_eyebrow: string;
    solutions_h2: string;
    solutions_card_cc_eyebrow: string;
    solutions_card_cc_title: string;
    solutions_card_cc_sub: string;
    solutions_card_cc_cta: string;
    solutions_card_voiceai_eyebrow: string;
    solutions_card_voiceai_title: string;
    solutions_card_voiceai_sub: string;
    solutions_card_voiceai_cta: string;
    solutions_card_omnichannel_eyebrow: string;
    solutions_card_omnichannel_title: string;
    solutions_card_omnichannel_sub: string;
    solutions_card_omnichannel_cta: string;
    solutions_card_programmable_telephony_eyebrow: string;
    solutions_card_programmable_telephony_title: string;
    solutions_card_programmable_telephony_sub: string;
    solutions_card_programmable_telephony_cta: string;

    // Anti-positioning (§7.1.2)
    ap_eyebrow: string;
    ap_h2_pre: string;
    ap_h2_accent: string;
    ap_sub: string;
    ap_col_verbara: string;
    ap_col_genesys: string;
    ap_col_asterisk: string;
    ap_col_vicidial: string;
    ap_row_source: string;
    ap_row_selfhost: string;
    ap_row_modern_ui: string;
    ap_row_ai: string;
    ap_row_multitenant: string;
    ap_row_latam: string;

    // How it works (§7.1.3)
    hiw_eyebrow: string;
    hiw_h2: string;
    hiw_caption: string;
    hiw_box_asterisk: string;
    hiw_box_asterisk_label: string;
    hiw_box_sdk: string;
    hiw_box_pro: string;
    hiw_box_platform: string;
    hiw_box_web: string;

    // Code proof (§7.1.4)
    cp_eyebrow: string;
    cp_h2_pre: string;
    cp_h2_accent: string;
    cp_filename: string;
    cp_caption: string;
    cp_card_packages_value: string;
    cp_card_packages_label: string;
    cp_card_tests_value: string;
    cp_card_tests_label: string;
    cp_card_vulns_value: string;
    cp_card_vulns_label: string;
    cp_card_aot_value: string;
    cp_card_aot_label: string;

    // Pricing teaser (§7.1.5)
    pt_eyebrow: string;
    pt_h2: string;
    pt_card_free_title: string;
    pt_card_free_tagline: string;
    pt_card_free_price: string;
    pt_card_free_cta: string;
    pt_card_self_title: string;
    pt_card_self_tagline: string;
    pt_card_self_price: string;
    pt_card_self_cta: string;
    pt_card_self_badge: string;
    pt_card_ent_title: string;
    pt_card_ent_tagline: string;
    pt_card_ent_price: string;
    pt_card_ent_cta: string;

    // FAQ (§7.1.6)
    faq_eyebrow: string;
    faq_h2: string;
    faq_q1: string;
    faq_a1: string;
    faq_q2: string;
    faq_a2: string;
    faq_q3: string;
    faq_a3: string;
    faq_q4: string;
    faq_a4: string;
    faq_q5: string;
    faq_a5: string;
    faq_q6: string;
    faq_a6: string;
    faq_q7: string;
    faq_a7: string;

    // Final CTA (§7.1.7)
    final_h2_pre: string;
    final_h2_accent: string;
    final_sub: string;
    final_cta: string;
  };
  pricing: {
    title: string;
    subtitle: string;
    cta_developer: string;
    cta_buy: string;
    cta_sales: string;
    cta_community: string;
    popular_badge: string;
    evaluators_badge: string;
    tier_0_name: string;
    tier_0_price: string;
    tier_0_tagline: string;
    tier_0_f1: string;
    tier_0_f2: string;
    tier_0_f3: string;
    tier_0_f4: string;
    tier_05_name: string;
    tier_05_price: string;
    tier_05_tagline: string;
    tier_05_f1: string;
    tier_05_f2: string;
    tier_05_f3: string;
    tier_05_f4: string;
    tier_1_name: string;
    tier_1_price: string;
    tier_1_tagline: string;
    tier_1_f1: string;
    tier_1_f2: string;
    tier_1_f3: string;
    tier_1_f4: string;
    tier_2_name: string;
    tier_2_price: string;
    tier_2_tagline: string;
    tier_2_f1: string;
    tier_2_f2: string;
    tier_2_f3: string;
    tier_2_f4: string;
    support_business_name: string;
    support_business_price: string;
    support_business_tagline: string;
    support_business_f1: string;
    support_business_f2: string;
    support_business_f3: string;
    support_business_f4: string;
    support_enterprise_name: string;
    support_enterprise_price: string;
    support_enterprise_tagline: string;
    support_enterprise_f1: string;
    support_enterprise_f2: string;
    support_enterprise_f3: string;
    support_enterprise_f4: string;
    tier_5_name: string;
    tier_5_price: string;
    tier_5_tagline: string;
    tier_5_f1: string;
    tier_5_f2: string;
    tier_5_f3: string;
    tier_5_f4: string;
    // Phase C — pricing redesign
    hero_h1: string;
    hero_sub: string;

    group_free_label: string;
    group_self_label: string;
    group_support_label: string;

    matrix_eyebrow: string;
    matrix_h2: string;

    matrix_feat_oss_source: string;
    matrix_feat_pro_features: string;
    matrix_feat_multitenant: string;
    matrix_feat_clustering: string;
    matrix_feat_support: string;
    matrix_feat_max_agents: string;
    matrix_feat_audit_retention: string;
    matrix_feat_whitelabel: string;
    matrix_feat_supply_chain: string;

    matrix_support_community: string;
    matrix_support_dedicated: string;

    faq_q1: string;
    faq_a1: string;
    faq_q2: string;
    faq_a2: string;
    faq_q3: string;
    faq_a3: string;
    best_for_label: string;             // column header / line label
    best_for_t0: string;                // Tier 0 → use-cases
    best_for_t0_5: string;
    best_for_t1: string;
    best_for_t2: string;
    best_for_support_business: string;    // support plans (not licence tiers)
    best_for_support_enterprise: string;
    best_for_t5: string;
    subtitle_2: string;                 // new line under hero subtitle
  };
  usecases: {
    // Index page
    index_eyebrow: string;
    index_h1_pre: string;
    index_h1_accent: string;
    index_sub: string;

    // Per-spoke metadata used on the index AND on each spoke's hero
    cc_index_eyebrow: string;
    cc_index_title: string;
    cc_index_sub: string;
    cc_index_cap1: string;
    cc_index_cap2: string;
    cc_index_cap3: string;
    cc_index_cta: string;

    voiceai_index_eyebrow: string;
    voiceai_index_title: string;
    voiceai_index_sub: string;
    voiceai_index_cap1: string;
    voiceai_index_cap2: string;
    voiceai_index_cap3: string;
    voiceai_index_cta: string;

    omnichannel_index_eyebrow: string;
    omnichannel_index_title: string;
    omnichannel_index_sub: string;
    omnichannel_index_cap1: string;
    omnichannel_index_cap2: string;
    omnichannel_index_cap3: string;
    omnichannel_index_cta: string;

    programmable_telephony_index_eyebrow: string;
    programmable_telephony_index_title: string;
    programmable_telephony_index_sub: string;
    programmable_telephony_index_cap1: string;
    programmable_telephony_index_cap2: string;
    programmable_telephony_index_cap3: string;
    programmable_telephony_index_cta: string;

    // (per-spoke detail blocks — added in F.1.6 through F.1.9)
    cc_hero_eyebrow: string;
    cc_hero_h1_pre: string;
    cc_hero_h1_accent: string;
    cc_hero_sub: string;
    cc_hero_cta_primary: string;
    cc_hero_cta_secondary: string;
    cc_ap_eyebrow: string;
    cc_ap_h2: string;
    cc_ap_sub: string;
    cc_ap_col_verbara: string;
    cc_ap_col_a: string;
    cc_ap_col_b: string;
    cc_ap_col_c: string;
    cc_ap_row_1: string;
    cc_ap_row_2: string;
    cc_ap_row_3: string;
    cc_ap_row_4: string;
    cc_ap_row_5: string;
    cc_ap_row_6: string;
    cc_ap_row_7: string;
    cc_ap_row_8: string;
    cc_ap_row_9: string;
    cc_cp_eyebrow: string;
    cc_cp_h2: string;
    cc_cp_filename: string;
    cc_cp_caption: string;
    cc_faq_eyebrow: string;
    cc_faq_h2: string;
    cc_faq_q1: string;
    cc_faq_a1: string;
    cc_faq_q2: string;
    cc_faq_a2: string;
    cc_faq_q3: string;
    cc_faq_a3: string;
    cc_faq_q4: string;
    cc_faq_a4: string;
    cc_faq_q5: string;
    cc_faq_a5: string;
    cc_faq_q6: string;
    cc_faq_a6: string;
    cc_pp_eyebrow: string;
    cc_pp_h2: string;
    cc_pp_body: string;
    cc_pp_cta: string;
    cc_final_h2_pre: string;
    cc_final_h2_accent: string;
    cc_final_sub: string;

    voiceai_hero_eyebrow: string;
    voiceai_hero_h1_pre: string;
    voiceai_hero_h1_accent: string;
    voiceai_hero_sub: string;
    voiceai_hero_cta_primary: string;
    voiceai_hero_cta_secondary: string;
    voiceai_ap_eyebrow: string;
    voiceai_ap_h2: string;
    voiceai_ap_sub: string;
    voiceai_ap_col_verbara: string;
    voiceai_ap_col_a: string;
    voiceai_ap_col_b: string;
    voiceai_ap_col_c: string;
    voiceai_ap_closed_cloud: string;
    voiceai_ap_row_1: string;
    voiceai_ap_row_2: string;
    voiceai_ap_row_3: string;
    voiceai_ap_row_4: string;
    voiceai_ap_row_5: string;
    voiceai_ap_row_6: string;
    voiceai_ap_row_7: string;
    voiceai_cp_eyebrow: string;
    voiceai_cp_h2: string;
    voiceai_cp_filename: string;
    voiceai_cp_caption: string;
    voiceai_faq_eyebrow: string;
    voiceai_faq_h2: string;
    voiceai_faq_q1: string;
    voiceai_faq_a1: string;
    voiceai_faq_q2: string;
    voiceai_faq_a2: string;
    voiceai_faq_q3: string;
    voiceai_faq_a3: string;
    voiceai_faq_q4: string;
    voiceai_faq_a4: string;
    voiceai_pp_eyebrow: string;
    voiceai_pp_h2: string;
    voiceai_pp_body: string;
    voiceai_pp_cta: string;
    voiceai_final_h2_pre: string;
    voiceai_final_h2_accent: string;
    voiceai_final_sub: string;

    omnichannel_hero_eyebrow: string;
    omnichannel_hero_h1_pre: string;
    omnichannel_hero_h1_accent: string;
    omnichannel_hero_sub: string;
    omnichannel_hero_cta_primary: string;
    omnichannel_hero_cta_secondary: string;
    omnichannel_ap_eyebrow: string;
    omnichannel_ap_h2: string;
    omnichannel_ap_sub: string;
    omnichannel_ap_col_verbara: string;
    omnichannel_ap_col_a: string;
    omnichannel_ap_col_b: string;
    omnichannel_ap_col_c: string;
    omnichannel_ap_row_1: string;
    omnichannel_ap_row_2: string;
    omnichannel_ap_row_3: string;
    omnichannel_ap_row_4: string;
    omnichannel_ap_row_5: string;
    omnichannel_ap_row_6: string;
    omnichannel_ap_row_7: string;
    omnichannel_cp_eyebrow: string;
    omnichannel_cp_h2: string;
    omnichannel_cp_filename: string;
    omnichannel_cp_caption: string;
    omnichannel_faq_eyebrow: string;
    omnichannel_faq_h2: string;
    omnichannel_faq_q1: string;
    omnichannel_faq_a1: string;
    omnichannel_faq_q2: string;
    omnichannel_faq_a2: string;
    omnichannel_faq_q3: string;
    omnichannel_faq_a3: string;
    omnichannel_faq_q4: string;
    omnichannel_faq_a4: string;
    omnichannel_pp_eyebrow: string;
    omnichannel_pp_h2: string;
    omnichannel_pp_body: string;
    omnichannel_pp_cta: string;
    omnichannel_final_h2_pre: string;
    omnichannel_final_h2_accent: string;
    omnichannel_final_sub: string;

    programmable_telephony_hero_eyebrow: string;
    programmable_telephony_hero_h1_pre: string;
    programmable_telephony_hero_h1_accent: string;
    programmable_telephony_hero_sub: string;
    programmable_telephony_hero_cta_primary: string;
    programmable_telephony_hero_cta_secondary: string;
    programmable_telephony_ap_eyebrow: string;
    programmable_telephony_ap_h2: string;
    programmable_telephony_ap_sub: string;
    programmable_telephony_ap_col_verbara: string;
    programmable_telephony_ap_col_a: string;
    programmable_telephony_ap_col_b: string;
    programmable_telephony_ap_col_c: string;
    programmable_telephony_ap_row_1: string;
    programmable_telephony_ap_row_2: string;
    programmable_telephony_ap_row_3: string;
    programmable_telephony_ap_row_4: string;
    programmable_telephony_ap_row_5: string;
    programmable_telephony_ap_row_6: string;
    programmable_telephony_ap_row_7: string;
    programmable_telephony_cp_eyebrow: string;
    programmable_telephony_cp_h2: string;
    programmable_telephony_cp_filename: string;
    programmable_telephony_cp_caption: string;
    programmable_telephony_faq_eyebrow: string;
    programmable_telephony_faq_h2: string;
    programmable_telephony_faq_q1: string;
    programmable_telephony_faq_a1: string;
    programmable_telephony_faq_q2: string;
    programmable_telephony_faq_a2: string;
    programmable_telephony_faq_q3: string;
    programmable_telephony_faq_a3: string;
    programmable_telephony_faq_q4: string;
    programmable_telephony_faq_a4: string;
    programmable_telephony_pp_eyebrow: string;
    programmable_telephony_pp_h2: string;
    programmable_telephony_pp_body: string;
    programmable_telephony_pp_cta: string;
    programmable_telephony_final_h2_pre: string;
    programmable_telephony_final_h2_accent: string;
    programmable_telephony_final_sub: string;
  };
  developer_license: {
    title: string;
    subtitle: string;
    coming_soon_title: string;
    coming_soon_body: string;
    contact_label: string;
    // Form fields (rendered when PUBLIC_TURNSTILE_SITE_KEY is configured)
    form_email_label: string;
    form_email_placeholder: string;
    form_fullName_label: string;
    form_fullName_placeholder: string;
    form_company_label: string;
    form_company_placeholder: string;
    form_useCase_label: string;
    form_useCase_placeholder: string;
    form_eula_label: string;
    form_submit: string;
    // States
    state_submitting: string;
    state_success_title: string;
    state_success_body_html: string; // contains {email} placeholder
    // Errors
    error_email_invalid: string;
    error_fullName_required: string;
    error_eula_required: string;
    error_captcha_required: string;
    error_rate_limited: string;
    error_service_unavailable: string;
    error_generic: string;
    // Sidebar
    what_you_get_title: string;
    what_you_get_agents: string;
    what_you_get_node: string;
    what_you_get_duration: string;
    what_you_get_features: string;
    what_you_get_mode: string;
  };
  legal_eula: {
    title: string;
    body: string;
  };
  legal_privacy: {
    title: string;
    body: string;
  };
  legal_terms: {
    title: string;
    body: string;
  };
}

const es_419: Messages = {
  meta: {
    site_title: 'Verbara — Software open-core honesto para contact center omnicanal',
    site_description:
      'Verbara es software de contact center omnicanal que se licencia para que cada empresa lo instale y opere en su propia infraestructura. Open-core: motor auditable y módulos comerciales, sin tarifas por minuto.',
  },
  nav: {
    pricing: 'Precios',
    developer_license: 'Licencia gratuita',
    github: 'GitHub',
    solutions: 'Soluciones',
    solutions_cc: 'Contact Center',
    solutions_voiceai: 'Voice AI',
    solutions_omnichannel: 'Omnichannel',
    solutions_programmable_telephony: 'Telefonía programable',
    solutions_all: 'Ver todas las soluciones →',
  },
  footer: {
    tagline: 'Verbara es software de contact center omnicanal que se licencia para que cada empresa lo instale y opere en su propia infraestructura.',
    column_resources: 'Recursos',
    resources_contact_sales: 'Contactar ventas',
    column_legal: 'Legal',
    legal_eula: 'EULA',
    legal_privacy: 'Privacidad',
    legal_terms: 'Términos',
    copyright: '© 2026 Harol A. Reina H. y contribuidores de Verbara.',
    trademark:
      'Verbara™. "Asterisk" es marca registrada de Sangoma Technologies / Digium; Verbara es un proyecto independiente.',
    column_solutions: 'Soluciones',
    column_stack: 'Stack',
    solutions_cc: 'Contact Center',
    solutions_voiceai: 'Voice AI',
    solutions_omnichannel: 'Omnichannel',
    solutions_programmable_telephony: 'Telefonía programable',
  },
  landing: {
    hero_title: 'El contact center open-core honesto.',
    hero_subtitle:
      'Motor auditable bajo Apache 2.0 + módulos Pro comerciales. Se instala en tu infraestructura. No ofrecemos servicio alojado. Sin tarifas por minuto, sin lock-in.',
    cta_developer: 'Obtener licencia gratuita de developer',
    cta_pricing: 'Ver precios',
    why_title: '¿Por qué Verbara?',
    why_subtitle:
      'Twilio, Genesys y Five9 cobran por minuto o $115–249 por agente al mes y se quedan con tus datos. Vicidial es gratis pero su UX es de 2008. Verbara cierra esa brecha.',
    why_b1_title: 'Auditable',
    why_b1_body:
      'Backend Apache 2.0, frontend Apache 2.0, SDK MIT. Tu equipo de seguridad puede leer cada línea antes de comprar.',
    why_b2_title: 'En tu infraestructura',
    why_b2_body:
      'Corre todo en tu data center o en tu nube, con tu Asterisk y tus troncales. Verbara no opera un servicio alojado: la instalación y los datos son tuyos, sin lock-in.',
    why_b3_title: 'Sin tarifas por minuto',
    why_b3_body:
      'Twilio cobra $0.014–0.045 por minuto de llamada y por mensaje. Verbara conecta directamente a tu PBX (Asterisk) — paga solo por tu telco.',
    stack_title: 'El stack open-core',
    stack_subtitle:
      'Cuatro repositorios, un ecosistema. Cada uno con la licencia adecuada a su rol.',
    stack_role_sdk:
      'Primitivas de telefonía (AMI / AGI / ARI / Live API / Sessions / Voice AI) — atractor de comunidad',
    stack_role_web: 'UI del operador (admin / agente / analítica / operaciones)',
    stack_role_platform: 'Backend de aplicación — motor completo de contact center',
    stack_role_pro:
      'Capas comerciales (multi-tenant, analítica, cluster, licensing)',
  },
  home: {
    hero_eyebrow: 'MIT SDK · Apache Platform · 0 vulns',
    hero_h1_pre: 'El runtime de comunicaciones que puedes',
    hero_h1_accent: 'auditar, ejecutar, poseer.',
    hero_sub: 'Verbara es software de contact center omnicanal que se licencia para que cada empresa lo instale y opere en su propia infraestructura. Open-core: motor auditable y módulos comerciales, sin tarifas por minuto. Asterisk-native: contact center, voice AI, omnichannel y más sobre un solo stack auditable, en tu data center o en tu nube.',
    hero_cta_primary: 'Corre el stack →',
    hero_cta_secondary: 'Ver soluciones →',
    hero_cta_dev_license: 'o consigue una licencia developer — gratis, firmada, válida 30 días →',
    hero_trust_packages: '27 paquetes SDK',
    hero_trust_tests: '2.893 tests unitarios',
    hero_trust_vulns: '0 paquetes vulnerables',
    hero_trust_oss: 'Open source en GitHub',
    hero_trust_signed: 'Imágenes firmadas (cosign)',
    solutions_eyebrow: 'Soluciones',
    solutions_h2: 'Cuatro formas del mismo runtime.',
    solutions_card_cc_eyebrow: 'Voz humana',
    solutions_card_cc_title: 'Contact Center',
    solutions_card_cc_sub: 'Operación omnichannel completa con AI nativa, dialer y agent assist.',
    solutions_card_cc_cta: 'Ver solución →',
    solutions_card_voiceai_eyebrow: 'Voz IA',
    solutions_card_voiceai_title: 'Voice AI',
    solutions_card_voiceai_sub: 'Voicebots y agentes IA inbound sobre tu Asterisk PBX.',
    solutions_card_voiceai_cta: 'Ver solución →',
    solutions_card_omnichannel_eyebrow: 'Mensajería',
    solutions_card_omnichannel_title: 'Omnichannel',
    solutions_card_omnichannel_sub: 'WhatsApp, SMS, email, web — once canales en un inbox.',
    solutions_card_omnichannel_cta: 'Ver solución →',
    solutions_card_programmable_telephony_eyebrow: 'Telefonía',
    solutions_card_programmable_telephony_title: 'Telefonía programable',
    solutions_card_programmable_telephony_sub: 'API programable sobre Asterisk. Sin tarifas por minuto.',
    solutions_card_programmable_telephony_cta: 'Ver solución →',

    ap_eyebrow: 'Lo que reemplazas',
    ap_h2_pre: 'Deja de rentar tu contact center.',
    ap_h2_accent: 'Empieza a correrlo.',
    ap_sub: 'Verbara está construido donde los trade-offs de los incumbentes se vuelven inaceptables: código, soberanía, costo total.',
    ap_col_verbara: 'Verbara',
    ap_col_genesys: 'Genesys / Five9',
    ap_col_asterisk: 'Asterisk + scripts',
    ap_col_vicidial: 'VICIdial / FreePBX',
    ap_row_source: 'Código disponible',
    ap_row_selfhost: 'Self-host',
    ap_row_modern_ui: 'UI de operación moderna',
    ap_row_ai: 'Pipeline AI nativo',
    ap_row_multitenant: 'Multi-tenant + clustering',
    ap_row_latam: 'LATAM por defecto (ES/PT)',

    hiw_eyebrow: 'Cómo funciona',
    hiw_h2: 'Cinco componentes, un stack, cada capa auditable.',
    hiw_caption: 'SDK y Platform son open-source. Pro añade overlays empresariales licenciados. Web es la UI de tus operadores.',
    hiw_box_asterisk: 'Asterisk PBX',
    hiw_box_asterisk_label: 'upstream',
    hiw_box_sdk: 'Verbara.Sdk',
    hiw_box_pro: 'Verbara.Sdk.Pro',
    hiw_box_platform: 'Verbara.Platform',
    hiw_box_web: 'Verbara.Platform.Web',

    cp_eyebrow: 'Lee el código',
    cp_h2_pre: 'Código real. Tests reales.',
    cp_h2_accent: 'Cero vaporware.',
    cp_filename: 'Program.cs',
    cp_caption: 'Usa Verbara.Sdk 2.1.0 — dotnet add package Verbara.Sdk →',
    cp_card_packages_value: '27',
    cp_card_packages_label: 'paquetes SDK',
    cp_card_tests_value: '2.893',
    cp_card_tests_label: 'tests unitarios pasando',
    cp_card_vulns_value: '0',
    cp_card_vulns_label: 'paquetes vulnerables',
    cp_card_aot_value: '.NET 10 AOT',
    cp_card_aot_label: 'compilación nativa anticipada',

    pt_eyebrow: 'Precios',
    pt_h2: 'Gratis para evaluar. Licencia self-host cuando escales.',
    pt_card_free_title: 'Gratis / Dev',
    pt_card_free_tagline: 'Tier 0 + Tier 0.5',
    pt_card_free_price: '$0',
    pt_card_free_cta: 'Ver licencia OSS →',
    pt_card_self_title: 'Self-Serve',
    pt_card_self_tagline: 'Tier 1 uso propio · Tier 2 para tus clientes',
    pt_card_self_price: 'desde $25.500/año',
    pt_card_self_cta: 'Ver planes self-host →',
    pt_card_self_badge: 'Recomendado',
    pt_card_ent_title: 'Enterprise',
    pt_card_ent_tagline: 'Tier 5 white-label · planes de soporte',
    pt_card_ent_price: 'A consultar',
    pt_card_ent_cta: 'Hablar con ventas →',

    faq_eyebrow: 'FAQ',
    faq_h2: 'Respuestas directas.',
    faq_q1: '¿Necesito Asterisk instalado antes de adoptar Verbara?',
    faq_a1: 'Sí. Verbara está construido sobre Asterisk PBX como su substrato de telefonía — no lo reemplazamos, modernizamos la UX del operador, el pipeline de AI y los overlays Pro alrededor de él. Si no tienes Asterisk, lo despliegas junto con Verbara (setup único, bien documentado). Si ya corres Asterisk, Verbara se conecta a tu dialplan y configuración existentes. Esto aplica para cualquier use-case: contact center, voice AI, omnichannel o telefonía programable.',
    faq_q2: '¿Corre en Kubernetes?',
    faq_a2: 'Sí. La Platform es K8s-native — multi-tenant y multi-clúster desde Tier 2. Los Helm charts vienen en Verbara.Sdk.Pro. También puedes correrlo en una sola VM con Docker Compose si tu escala no justifica K8s todavía — el stack es portable, sin dependencias ocultas de cloud.',
    faq_q3: '¿Qué pasa con mi deployment si dejo de pagar Pro?',
    faq_a3: 'El motor OSS (SDK MIT + Platform Apache) sigue corriendo indefinidamente — sin kill switch, sin verificación cloud. Cuando expira tu licencia y pasa la gracia pierdes las features Pro de valor añadido: dialer predictivo, agent assist, analytics, call analytics, CSAT, event store y tipificación avanzada/AI. Lo que mantiene el servicio en pie no se apaga: multi-tenant, routing, realtime y clustering siguen funcionando, igual que las conversaciones. Datos y audit logs siguen siendo tuyos. No podemos ni vamos a desactivar una instalación que dejaste de pagar; simplemente dejamos de enviar releases nuevos de Pro.',
    faq_q4: '¿Hay SLA en la edición OSS?',
    faq_a4: 'No. La edición OSS (Tier 0) tiene soporte community vía GitHub issues y Discord público, con tiempo de respuesta best-effort. Los tiers comerciales self-host incluyen soporte por email (Tier 1) o email + Slack (Tier 2), con tiempos de respuesta objetivo, sin tiempos comprometidos. Si necesitas tiempos de respuesta comprometidos, están los planes Soporte Business (horario laboral, primera respuesta a un incidente crítico en 4 horas hábiles) y Soporte Enterprise (24/7, primera respuesta a un incidente crítico en 1 hora, contacto técnico asignado), a consultar con ventas. Verbara corre en tu infraestructura, así que comprometemos tiempos de respuesta, nunca disponibilidad.',
    faq_q5: '¿LATAM (ES, PT) es ciudadano de primera o traducción tardía?',
    faq_a5: 'Primera clase. El locale por defecto es es-419 (español LATAM neutro) — verbara.io/ sirve español, la versión inglesa vive en /en-US/. Documentación, soporte y UI del producto se autoran en tres locales (es-419, en-US, pt-BR) con paridad enforced en CI. Ejemplos en pricing, casos y nombres de tier se inclinan a contextos LATAM (BPO, telcos). Verbara está construido por gente que piensa en español.',
    faq_q6: '¿Por dónde empiezo según mi use-case?',
    faq_a6: 'Cada solución tiene su propia página con código, anti-positioning y FAQ específicos: contact-center para BPO/telco, voice-ai para voicebots inbound, omnichannel para WhatsApp/SMS/email, programmable-telephony para telefonía programable embebida. Saca una licencia Pro Developer (Tier 0.5, gratis, 30 días) que desbloquea las features Pro para uso interno, con hasta 5 agentes licenciados — evalúa el use-case que más te encaje sin compromiso.',
    faq_q7: '¿Cómo verifico que la imagen que despliego es la real?',
    faq_a7: 'Cada imagen de Verbara Platform (api, realtime, renderer, mail, web) está firmada con cosign y se ancla por digest de manifest-list — el mismo valor que cosign firma. Verificas cualquier imagen con la llave pública que publicamos en verbara.io/keys/cosign.pub: `cosign verify --key https://verbara.io/keys/cosign.pub --insecure-ignore-tlog ghcr.io/verbara/platform/api:vX.Y.Z`. El chart de Helm ancla por digest las imágenes api y realtime, y trae una política Kyverno que verifica la firma cosign al admitir el pod: es opcional (exige Kyverno ≥ 1.11 en tu clúster) y viene desactivada por defecto. Las licencias anuales de Tier 2 y Tier 5 (.lic) llevan lo que tienes derecho a usar —tier, funciones, agentes licenciados y vencimiento—, no una lista de digests de imagen. Un cron diario re-verifica los digests publicados contra el registry y avisa si alguno mutó.',

    final_h2_pre: 'Deja de rentar tu stack de comunicaciones.',
    final_h2_accent: 'Empieza a correrlo.',
    final_sub: 'Licencia developer 30 días, firmada, gratis. Sin tarjeta de crédito.',
    final_cta: 'Obtén una licencia developer →',
  },
  pricing: {
    title: 'Precios',
    subtitle:
      'Software open-core honesto — paga por el motor, nunca por la UI ni el backend base.',
    cta_developer: 'Licencia gratuita de developer',
    cta_buy: 'Comprar (próximamente)',
    cta_sales: 'Hablar con ventas',
    cta_community: 'Ver en GitHub',
    popular_badge: 'Más popular',
    evaluators_badge: 'Para evaluadores',
    tier_0_name: 'Community',
    tier_0_price: 'Gratis',
    tier_0_tagline: 'Self-host open source. Sin clave Pro.',
    tier_0_f1: 'Verbara Sdk (MIT) — SDK base completo',
    tier_0_f2: 'Self-host de Platform + Web (Apache 2.0)',
    tier_0_f3: 'Sin funciones Pro',
    tier_0_f4: 'Soporte comunitario (issues de GitHub)',
    tier_05_name: 'Pro Developer',
    tier_05_price: 'Gratis',
    tier_05_tagline: 'Funciones Pro para uso interno y evaluación. Auto-emitida.',
    tier_05_f1: 'Todas las funciones Pro desbloqueadas',
    tier_05_f2: '≤5 agentes · ≤1 nodo',
    tier_05_f3: '30 días renovables gratis',
    tier_05_f4: 'Nunca bloquea por número de agentes',
    tier_1_name: 'Pro Self-Host Startup',
    tier_1_price: '$5.000 / año',
    tier_1_tagline: 'Conjunto restringido de funciones. Para tu propia operación, no para atender clientes de terceros.',
    tier_1_f1: 'Cluster, Dialer, EventStore, Routing, Realtime',
    tier_1_f2: 'Single-tenant solamente',
    tier_1_f3: '≤25 agentes licenciados · 1 clúster',
    tier_1_f4: 'Soporte por email · respuesta objetivo 48 h',
    tier_2_name: 'Pro Self-Host Business',
    tier_2_price: 'desde $25.500 / año · 50 agentes licenciados',
    tier_2_tagline: 'Todas las funciones Pro. Multi-tenant. Multi-clúster.',
    tier_2_f1: 'Todas las funciones Pro (incl. AgentAssist, CallAnalytics)',
    tier_2_f2: 'Aislamiento multi-tenant',
    tier_2_f3: '≤500 agentes licenciados por despliegue · multi-clúster',
    tier_2_f4: 'Email + Slack · respuesta objetivo 24 h',
    support_business_name: 'Soporte Business',
    support_business_price: 'A consultar',
    support_business_tagline: 'Soporte en horario laboral para tu instalación self-host.',
    support_business_f1: 'Soporte en horario laboral',
    support_business_f2: 'Primera respuesta a un incidente crítico en ≤4 horas hábiles',
    support_business_f3: 'Comprometemos tiempos de respuesta, nunca disponibilidad',
    support_business_f4: 'Tu instalación corre en tu infraestructura',
    support_enterprise_name: 'Soporte Enterprise',
    support_enterprise_price: 'A consultar',
    support_enterprise_tagline: 'Soporte 24/7 con un contacto técnico asignado.',
    support_enterprise_f1: 'Soporte 24/7',
    support_enterprise_f2: 'Primera respuesta a un incidente crítico en ≤1 hora',
    support_enterprise_f3: 'Contacto técnico asignado',
    support_enterprise_f4: 'Comprometemos tiempos de respuesta, nunca disponibilidad',
    tier_5_name: 'White-label / OEM',
    tier_5_price: 'tramos de Tier 2 ×1,6 · mínimo $60.000 / año',
    tier_5_tagline: 'Self-host. Eliminación de marca. Sin rev share.',
    tier_5_f1: 'Todas las funciones de Tier 2 +',
    tier_5_f2: 'Theming personalizado + eliminación de marca',
    tier_5_f3: 'Acuerdo de reventa',
    tier_5_f4: 'Soporte dedicado para partners',
    hero_h1: 'Elige el tier que coincide con cómo operas.',
    hero_sub: 'Gratis para evaluar. Self-host con licencia cuando shipees. Planes de soporte cuando necesites tiempos de respuesta comprometidos.',

    group_free_label: 'Gratis · evaluadores · usuarios OSS',
    group_self_label: 'Self-host · pago anual',
    group_support_label: 'Planes de soporte · a consultar',

    matrix_eyebrow: 'Comparar features',
    matrix_h2: 'Cada feature, cada tier — sin asteriscos.',

    matrix_feat_oss_source: 'SDK + Platform open-source',
    matrix_feat_pro_features: 'Features Pro',
    matrix_feat_multitenant: 'Multi-tenant',
    matrix_feat_clustering: 'Clustering / multi-clúster',
    matrix_feat_support: 'Soporte',
    matrix_feat_max_agents: 'Agentes licenciados máx.',
    matrix_feat_audit_retention: 'Retención de audit log',
    matrix_feat_whitelabel: 'White-label / OEM',
    matrix_feat_supply_chain: 'Verificación de cadena de suministro',

    matrix_support_community: 'community',
    matrix_support_dedicated: 'dedicado',

    faq_q1: '¿Puedo subir o bajar de tier?',
    faq_a1: 'Subir, en cualquier momento; bajar, en la renovación. Las features se ajustan al cambio del tier y los datos y la configuración persisten. En self-host, pasar al tramo siguiente de agentes licenciados nunca bloquea la operación: facturamos la diferencia prorrateada hasta la renovación, reemitimos la licencia y no cobramos hacia atrás; bajar de tramo aplica recién en la renovación.',
    faq_q2: '¿Hay descuento anual?',
    faq_a2: 'Tiers self-host (1, 2) se facturan anualmente por adelantado, con un mínimo de 12 meses y de 50 agentes licenciados declarados — no hay versión mensual. Tier 5 (white-label/OEM) también es anual: los tramos de Tier 2 ×1,6.',
    faq_q3: '¿Ofrecen descuento académico o non-profit?',
    faq_a3: 'Sí. Organizaciones non-profit registradas y universidades acreditadas obtienen 50% de descuento sobre el tramo base del tier — en Tier 2, los primeros 25 agentes licenciados; los tramos por encima van a precio de lista. No aplica a Tier 5 ni al paquete de implementación. Manda licencia + comprobante a licensing@verbara.io.',
    best_for_label: 'Mejor para',
    best_for_t0: 'Voice AI · Telefonía programable · CC (≤5 agentes evaluación)',
    best_for_t0_5: 'Cualquier use-case en evaluación de 30 días',
    best_for_t1: 'Tu propia operación',
    best_for_t2: 'CC multi-tenant · Omnichannel · Voice AI productivo',
    best_for_support_business: 'Equipos que operan su instalación en horario laboral',
    best_for_support_enterprise: 'Operación 24/7 · CC enterprise',
    best_for_t5: 'Telefonía programable white-label · Vertical resellers',
    subtitle_2: 'Cualquier tier sirve cualquier use-case — la diferencia es escala, multi-tenant y soporte.',
  },
  usecases: {
    index_eyebrow: 'Soluciones',
    index_h1_pre: 'Un runtime,',
    index_h1_accent: 'cuatro formas.',
    index_sub: 'El mismo motor open-core sirve cuatro use-cases distintos. Elige el que coincide con cómo operas.',

    cc_index_eyebrow: 'Voz humana',
    cc_index_title: 'Contact Center',
    cc_index_sub: 'Operación omnichannel completa con AI nativa, dialer predictivo y agent assist en tiempo real.',
    cc_index_cap1: 'Multi-tenant + clustering',
    cc_index_cap2: 'Speech analytics post-llamada (próximamente)',
    cc_index_cap3: 'Wallboard + SLA tracking',
    cc_index_cta: 'Ver solución →',

    voiceai_index_eyebrow: 'Voz IA',
    voiceai_index_title: 'Voice AI',
    voiceai_index_sub: 'Voicebots y agentes IA inbound sobre tu Asterisk PBX. Sin SIP gymnastics.',
    voiceai_index_cap1: '6 STT · 6 TTS · OpenAI Realtime bridge',
    voiceai_index_cap2: 'Smart Turn detection + barge-in',
    voiceai_index_cap3: 'Self-host en tu infraestructura',
    voiceai_index_cta: 'Ver solución →',

    omnichannel_index_eyebrow: 'Mensajería',
    omnichannel_index_title: 'Omnichannel',
    omnichannel_index_sub: 'Once canales en un solo inbox. WhatsApp Meta directo, sin intermediarios.',
    omnichannel_index_cap1: '11 conectores · WhatsApp 24h window',
    omnichannel_index_cap2: 'Flows DAG con nodos LLM',
    omnichannel_index_cap3: 'Multi-tenant white-label',
    omnichannel_index_cta: 'Ver solución →',

    programmable_telephony_index_eyebrow: 'Telefonía',
    programmable_telephony_index_title: 'Telefonía programable',
    programmable_telephony_index_sub: 'AMI · AGI · ARI · Live API. La telefonía como librería, no como servicio rentado.',
    programmable_telephony_index_cap1: 'Sin tarifas por minuto',
    programmable_telephony_index_cap2: 'Federación multi-servidor',
    programmable_telephony_index_cap3: 'Activities state-machines',
    programmable_telephony_index_cta: 'Ver solución →',

    cc_hero_eyebrow: 'Solución · Contact Center',
    cc_hero_h1_pre: 'El contact center que tu equipo de seguridad',
    cc_hero_h1_accent: 'puede leer.',
    cc_hero_sub: 'Para BPO ops leads, telco product owners y MSP/integradores que operan tráfico real. Open-core de extremo a extremo, sin tarifas por minuto, multi-tenant nativo y softphone WebRTC en el navegador.',
    cc_hero_cta_primary: 'Licencia developer →',
    cc_hero_cta_secondary: 'Ver pricing CC',
    cc_ap_eyebrow: 'Lo que reemplazas',
    cc_ap_h2: 'Deja de rentar tu contact center.',
    cc_ap_sub: 'Cuatro categorías de incumbentes — y dónde Verbara cierra cada brecha.',
    cc_ap_col_verbara: 'Verbara',
    cc_ap_col_a: 'Genesys / Five9',
    cc_ap_col_b: 'Asterisk + scripts',
    cc_ap_col_c: 'VICIdial / FreePBX',
    cc_ap_row_1: 'Código disponible',
    cc_ap_row_2: 'Self-host',
    cc_ap_row_3: 'UI moderna',
    cc_ap_row_4: 'Pipeline AI nativo',
    cc_ap_row_5: 'Multi-tenant + clustering',
    cc_ap_row_6: 'Speech analytics (próximamente)',
    cc_ap_row_7: 'LATAM por defecto (ES/PT)',
    cc_ap_row_8: 'Softphone WebRTC en el navegador',
    cc_ap_row_9: 'Config de troncales/DID por UI',
    cc_cp_eyebrow: 'Lee el código',
    cc_cp_h2: 'Operación CC en código real.',
    cc_cp_filename: 'CallCenterHost.cs',
    cc_cp_caption: 'Verbara.Platform — bootstrap del API CC con multi-tenant + Pro features →',
    cc_faq_eyebrow: 'FAQ · Contact Center',
    cc_faq_h2: 'Preguntas de operadores.',
    cc_faq_q1: '¿Cuántos agentes soporta, y cómo se cuentan?',
    cc_faq_a1: 'Se cuentan agentes licenciados, no conexiones: cada identidad de agente habilitada de cada cliente, se conecte o no, y cualquiera que atienda; el despliegue paga el día del mes con más contando a la vez, sumando todos sus clientes. Tier 1 self-host está limitado a 25; Tier 2 sube a 500 por despliegue con multi-clúster, y más solo por contrato tras una prueba de carga. La cuota es por licencia, no técnica — el motor escala horizontalmente con clustering Pro.',
    cc_faq_q2: '¿Multi-tenant para BPOs?',
    cc_faq_a2: 'Sí, desde Tier 2 self-host. Aislamiento estricto por tenant, routing por skill por tenant, impersonation cross-tenant para administración. Cada cliente del BPO ve solo su data y sus agentes.',
    cc_faq_q3: '¿Compatibilidad con mi PBX existente?',
    cc_faq_a3: 'Si tu PBX es Asterisk (cualquier versión 16+), Verbara conecta a tu dialplan vía AMI/ARI. Si tu PBX es Cisco/Avaya, necesitas un gateway SIP a Asterisk; soportamos los más comunes en docs.',
    cc_faq_q4: '¿Mis agentes necesitan un teléfono físico o un softphone instalado?',
    cc_faq_a4: 'No. Verbara trae un softphone WebRTC dentro del workspace del agente: toman y hacen llamadas directo desde el navegador, sin teléfono de escritorio ni software de softphone que instalar y mantener. El agente entra a la URL, registra su extensión y ya está en línea — ideal para equipos remotos y BPOs que no quieren administrar hardware ni perfiles de softphone por puesto.',
    cc_faq_q5: '¿Tengo que editar el dialplan de Asterisk para conectar troncales y números?',
    cc_faq_a5: 'No. Las troncales SIP y los DID se configuran desde la UI de administración con un asistente guiado, incluido un test de conectividad que valida el registro de la troncal antes de poner tráfico en producción. Sin editar archivos de dialplan a mano ni reiniciar Asterisk para cada cambio. Si prefieres dialplan crudo, sigue siendo tu Asterisk — pero la mayoría de la operación diaria ya no lo requiere.',
    cc_faq_q6: '¿Qué pasa si a un agente se le cae el internet o cierra la pestaña a mitad de turno?',
    cc_faq_a6: 'Verbara lo detecta. Un heartbeat de liveness identifica al agente desconectado o "zombie" y reacciona: el trabajo digital huérfano (chats, WhatsApp, email) se re-encola automáticamente al frente de su cola para el siguiente agente vivo, y si una llamada de voz se cae con el cliente en línea, el cliente recibe un callback prioritario al siguiente agente disponible de su cola de origen. Además, defines límites de capacidad concurrente por canal y un MaxTotal entre canales asíncronos, con default por tenant y override por agente — para que nadie quede sobre-asignado.',
    cc_pp_eyebrow: 'Precios CC',
    cc_pp_h2: '¿Qué tier necesitas?',
    cc_pp_body: 'Tier 1 ($5k/año) para tu propia operación: single-tenant, ≤25 agentes licenciados. Tier 2 (desde $25.500/año · 50 agentes licenciados) para atender a tus clientes: multi-tenant + multi-clúster. Soporte Enterprise si tu operación necesita respuesta 24/7.',
    cc_pp_cta: 'Ver pricing completo →',
    cc_final_h2_pre: 'El CC que',
    cc_final_h2_accent: 'puedes auditar.',
    cc_final_sub: 'Licencia developer 30 días, firmada, gratis. Evalúa todo Pro sin compromiso.',

    voiceai_hero_eyebrow: 'Solución · Voice AI',
    voiceai_hero_h1_pre: 'Voicebots inbound',
    voiceai_hero_h1_accent: 'sobre tu PBX.',
    voiceai_hero_sub: 'STT, TTS y turn-taking nativos sobre Asterisk. Sin SIP gymnastics, sin per-minute, sin lock-in al proveedor de voz.',
    voiceai_hero_cta_primary: 'Licencia developer →',
    voiceai_hero_cta_secondary: 'Ver código',
    voiceai_ap_eyebrow: 'Lo que reemplazas',
    voiceai_ap_h2: 'Voicebots sin alquilar la voz.',
    voiceai_ap_sub: 'Las plataformas de voicebot en la nube te cobran por minuto y te lockean al stack de un proveedor. Verbara hace lo opuesto.',
    voiceai_ap_col_verbara: 'Verbara',
    voiceai_ap_col_a: 'Vapi',
    voiceai_ap_col_b: 'Bland.ai · Retell',
    voiceai_ap_col_c: 'Pipecat (OSS)',
    voiceai_ap_closed_cloud: '✗ servicio cerrado en la nube',
    voiceai_ap_row_1: 'Open-core',
    voiceai_ap_row_2: 'Self-host completo',
    voiceai_ap_row_3: 'Asterisk-native (sin SIP gymnastics)',
    voiceai_ap_row_4: 'Multi-tenant',
    voiceai_ap_row_5: '6 STT + 6 TTS swappables',
    voiceai_ap_row_6: 'OpenAI Realtime bridge',
    voiceai_ap_row_7: 'Smart Turn + barge-in',
    voiceai_cp_eyebrow: 'Lee el código',
    voiceai_cp_h2: 'Un voicebot en 30 líneas.',
    voiceai_cp_filename: 'VoiceAgent.cs',
    voiceai_cp_caption: 'Verbara.Sdk.VoiceAI — agente Deepgram + ElevenLabs respondiendo a llamada Asterisk →',
    voiceai_faq_eyebrow: 'FAQ · Voice AI',
    voiceai_faq_h2: 'Preguntas de builders.',
    voiceai_faq_q1: '¿Qué proveedores de STT/TTS soporta?',
    voiceai_faq_a1: 'STT: Deepgram, Google, Whisper, Azure, Cartesia, AssemblyAI, Speechmatics. TTS: ElevenLabs Flash 2.5, Deepgram Aura 2, LMNT, Azure, Cartesia, Speechmatics. Plus bridge directo al OpenAI Realtime API. Swappables vía configuración, no recompilación.',
    voiceai_faq_q2: '¿Cuál es la latencia end-to-end?',
    voiceai_faq_a2: 'Con Smart Turn detection + Deepgram Nova + ElevenLabs Flash 2.5 + barge-in: ~600ms p95 desde fin-de-frase del humano hasta primer phoneme TTS, midiendo en infra propia con VU 100. Latencia exacta depende de tu infra y el LLM upstream.',
    voiceai_faq_q3: '¿Necesito telefonía propia?',
    voiceai_faq_a3: 'Sí. Necesitas un PBX Asterisk para que el SDK reciba audio (puede ser tuyo, de un cliente, o desplegado junto con Verbara) y tus propias troncales SIP. Verbara no ofrece telefonía gestionada: el Asterisk y las troncales siempre los aporta tu operación.',
    voiceai_faq_q4: '¿Cómo escalo a agentes humanos cuando el voicebot transfiere?',
    voiceai_faq_a4: 'El voicebot vive sobre el mismo runtime que el contact center, así que un escalamiento a humano aterriza en un agente real con softphone WebRTC en el navegador — sin teléfono de escritorio ni instalación. Y si a ese agente se le cae la conexión a mitad de la llamada transferida, el liveness de presencia lo detecta y dispara un callback prioritario al cliente hacia el siguiente agente vivo. La voz IA y la humana comparten cola, no son dos productos pegados con cinta.',
    voiceai_pp_eyebrow: 'Precios Voice AI',
    voiceai_pp_h2: '¿Por dónde empiezas?',
    voiceai_pp_body: 'Tier 0 community gratis para evaluación con SDK MIT directo. Tier 0.5 (Pro Developer, gratis 30 días) para todas las features Pro. Tier 1+ cuando shipees a producción single-tenant.',
    voiceai_pp_cta: 'Ver pricing completo →',
    voiceai_final_h2_pre: 'Voicebots',
    voiceai_final_h2_accent: 'sin renta.',
    voiceai_final_sub: 'Licencia developer 30 días, firmada, gratis. SDK MIT — léelo entero antes de adoptar.',

    omnichannel_hero_eyebrow: 'Solución · Omnichannel',
    omnichannel_hero_h1_pre: 'Once canales,',
    omnichannel_hero_h1_accent: 'un inbox.',
    omnichannel_hero_sub: 'WhatsApp Meta directo (sin BSP intermedio), SMS, email, WebChat, Telegram, IG, Messenger y más. Multi-tenant, con Flows DAG y nodos LLM.',
    omnichannel_hero_cta_primary: 'Licencia developer →',
    omnichannel_hero_cta_secondary: 'Ver código',
    omnichannel_ap_eyebrow: 'Lo que reemplazas',
    omnichannel_ap_h2: 'Once canales sin per-message.',
    omnichannel_ap_sub: 'Las plataformas de mensajería en la nube cobran por mensaje + por proveedor + por canal. Verbara las unifica.',
    omnichannel_ap_col_verbara: 'Verbara',
    omnichannel_ap_col_a: 'Twilio Conv.',
    omnichannel_ap_col_b: 'Sinch · MessageBird',
    omnichannel_ap_col_c: 'Chatwoot (OSS)',
    omnichannel_ap_row_1: 'Open-core',
    omnichannel_ap_row_2: 'Self-host',
    omnichannel_ap_row_3: '11 conectores out-of-box',
    omnichannel_ap_row_4: 'WhatsApp Meta directo',
    omnichannel_ap_row_5: 'Flows DAG con nodos LLM',
    omnichannel_ap_row_6: 'Multi-tenant white-label',
    omnichannel_ap_row_7: 'Voz nativa integrada',
    omnichannel_cp_eyebrow: 'Lee el código',
    omnichannel_cp_h2: 'Una sola cola para todo.',
    omnichannel_cp_filename: 'OmnichannelRouter.cs',
    omnichannel_cp_caption: 'Verbara.Platform — WhatsApp + SMS + WebChat en un Flow DAG con 1 nodo LLM →',
    omnichannel_faq_eyebrow: 'FAQ · Omnichannel',
    omnichannel_faq_h2: 'Preguntas de mensajería.',
    omnichannel_faq_q1: '¿WhatsApp Business API directo o vía BSP?',
    omnichannel_faq_a1: 'Directo a Meta. Verbara implementa el WhatsApp Business Cloud API con HMAC verification y manejo de la ventana de 24h. Tú obtienes tu propio Business Account, sin BSP entre tú y Meta. Templates approved se gestionan vía Flows.',
    omnichannel_faq_q2: '¿Soporta SMS bulk con providers regionales?',
    omnichannel_faq_a2: 'Sí. El conector SMS es provider-agnostic con un provider Twilio incluido por defecto, plus segment calculation. Para LATAM, providers regionales (Infobip, Movile, etc.) se conectan implementando un IProvider — un par de horas de trabajo.',
    omnichannel_faq_q3: '¿Cómo se enrutan conversaciones cross-canal?',
    omnichannel_faq_a3: 'El módulo Conversations correlaciona por contacto: si un cliente escribe por WhatsApp y luego por email, ambos hits aterrizan en la misma conversación con timeline unificada. Routing es por skill/queue/team, no por canal — el operador ve toda la historia.',
    omnichannel_faq_q4: '¿Cuántas conversaciones simultáneas puede manejar un agente?',
    omnichannel_faq_a4: 'Tú lo defines. La capacidad concurrente es configurable por canal (chat, email, SMS, voz) más un MaxTotal entre canales asíncronos, con un default por tenant y override por agente — un senior puede llevar más chats que un junior sin tocar a nadie más. Y si un agente se desconecta, su trabajo digital en curso se re-encola al frente de su cola para el siguiente agente vivo, así que la carga no se queda atascada en una pestaña muerta.',
    omnichannel_pp_eyebrow: 'Precios Omnichannel',
    omnichannel_pp_h2: '¿Qué tier necesitas?',
    omnichannel_pp_body: 'Tier 0 community para evaluación self-host. Tier 2 (desde $25.500/año · 50 agentes licenciados) para operar tu propio servicio multi-tenant. Planes de soporte con tiempos de respuesta comprometidos, a consultar.',
    omnichannel_pp_cta: 'Ver pricing completo →',
    omnichannel_final_h2_pre: 'Once canales,',
    omnichannel_final_h2_accent: 'sin per-message.',
    omnichannel_final_sub: 'Licencia developer 30 días, firmada, gratis. WhatsApp Meta directo, sin intermediarios.',

    programmable_telephony_hero_eyebrow: 'Solución · Telefonía programable',
    programmable_telephony_hero_h1_pre: 'Telefonía como librería,',
    programmable_telephony_hero_h1_accent: 'no como renta.',
    programmable_telephony_hero_sub: 'AMI · AGI · ARI · Live API · Activities. SDK MIT con federación multi-servidor, sin tarifas por minuto. Tu Asterisk, tu telco, tu código.',
    programmable_telephony_hero_cta_primary: 'dotnet add package Verbara.Sdk',
    programmable_telephony_hero_cta_secondary: 'Ver código',
    programmable_telephony_ap_eyebrow: 'Lo que reemplazas',
    programmable_telephony_ap_h2: 'Telefonía programable sin per-minute.',
    programmable_telephony_ap_sub: 'Las plataformas de telefonía en la nube cobran $0.014–0.045 por minuto y te encierran en su SIP. Verbara conecta directo a tu telco.',
    programmable_telephony_ap_col_verbara: 'Verbara',
    programmable_telephony_ap_col_a: 'Twilio',
    programmable_telephony_ap_col_b: 'Vonage · Plivo',
    programmable_telephony_ap_col_c: 'Jambonz (OSS)',
    programmable_telephony_ap_row_1: 'Open-core MIT',
    programmable_telephony_ap_row_2: 'Sin tarifas por minuto',
    programmable_telephony_ap_row_3: 'Asterisk-native',
    programmable_telephony_ap_row_4: 'Federación multi-servidor',
    programmable_telephony_ap_row_5: 'Activities state-machines',
    programmable_telephony_ap_row_6: 'Barge-in + turn-taking',
    programmable_telephony_ap_row_7: 'Multi-tenant licensing',
    programmable_telephony_cp_eyebrow: 'Lee el código',
    programmable_telephony_cp_h2: 'Outbound call + bridge + record.',
    programmable_telephony_cp_filename: 'OutboundCallExample.cs',
    programmable_telephony_cp_caption: 'Verbara.Sdk.Ari — coloca llamada outbound, hace bridge entre dos canales, graba el resultado →',
    programmable_telephony_faq_eyebrow: 'FAQ · Telefonía programable',
    programmable_telephony_faq_h2: 'Preguntas de telefonía.',
    programmable_telephony_faq_q1: '¿Necesito operar mi propio Asterisk?',
    programmable_telephony_faq_a1: 'Sí. Verbara es una librería sobre Asterisk; tú operas el PBX (tuyo, on-prem o en cloud) y conectas el SDK vía AMI/ARI. Verbara no ofrece telefonía gestionada: el Asterisk y las troncales siempre los aportas tú.',
    programmable_telephony_faq_q2: '¿Qué codecs soporta?',
    programmable_telephony_faq_a2: 'El SDK pasa el audio que Asterisk te entrega — soporta los codecs que tu Asterisk soporte (G.711, G.722, Opus, PCM, etc.). El pipeline VoiceAI hace resampling interno entre formatos cuando el LLM/TTS necesita 16kHz PCM.',
    programmable_telephony_faq_q3: '¿Federación multi-servidor de qué escala?',
    programmable_telephony_faq_a3: 'VerbaraServerPool soporta arbitrarios servidores Asterisk con failover y routing por canal/tenant. Hemos validado pools de hasta 8 nodos en R5.5 production validation; más allá depende de tu infra de PBX.',
    programmable_telephony_faq_q4: '¿Cómo embebo voz para humanos, no solo APIs?',
    programmable_telephony_faq_a4: 'Además de AMI/AGI/ARI/Live API para tu telefonía programable, la Platform incluye un softphone WebRTC dentro del workspace completo del agente — un puesto de operador en el navegador, no solo audio WebRTC suelto. Toman y hacen llamadas sin teléfono de escritorio ni softphone que instalar. Y conectas tus troncales SIP y DID desde la UI con un asistente guiado y test de conectividad, sin editar dialplan a mano. Las primitivas crudas siguen ahí cuando quieras construir; el puesto humano viene listo cuando lo necesitas.',
    programmable_telephony_pp_eyebrow: 'Precios · Telefonía programable',
    programmable_telephony_pp_h2: '¿Qué necesitas licenciar?',
    programmable_telephony_pp_body: 'Tier 0 community gratis con SDK MIT directo (community + community telephony primitives). Tier 1 desbloquea un conjunto restringido de features Pro, solo para uso interno: clustering, dialer, event store, enrutamiento, realtime, tipificación avanzada con IA y encuestas CSAT — sin multi-tenant ni agent assist. Para atender clientes propios sobre tu instalación, Tier 2. Tier 5 white-label para resellers.',
    programmable_telephony_pp_cta: 'Ver pricing completo →',
    programmable_telephony_final_h2_pre: 'Telefonía',
    programmable_telephony_final_h2_accent: 'que sí posees.',
    programmable_telephony_final_sub: 'Licencia developer 30 días, firmada, gratis. SDK MIT — la base es tuya para siempre.',
  },
  developer_license: {
    title: 'Licencia gratuita de Pro Developer',
    subtitle:
      'Evalúa todas las funciones de Verbara Pro sin contactar a ventas. Renovación gratuita cada 30 días.',
    coming_soon_title: 'Auto-servicio próximamente',
    coming_soon_body:
      'El portal de auto-emisión Tier 0.5 entra en línea con nuestro lanzamiento público. Mientras tanto, escribe a licensing@verbara.io para recibir una licencia de developer emitida manualmente — usualmente respondemos en menos de 24 horas.',
    contact_label: 'Contactar a licensing@verbara.io',
    form_email_label: 'Correo electrónico',
    form_email_placeholder: 'tu@empresa.com',
    form_fullName_label: 'Nombre completo',
    form_fullName_placeholder: 'Alicia García',
    form_company_label: 'Empresa (opcional)',
    form_company_placeholder: 'Acme Corp',
    form_useCase_label: 'Caso de uso (opcional)',
    form_useCase_placeholder: 'Describe brevemente cómo planeas evaluar Verbara Pro',
    form_eula_label: 'Acepto el EULA y la Política de privacidad',
    form_submit: 'Solicitar licencia gratuita',
    state_submitting: 'Enviando…',
    state_success_title: 'Solicitud recibida',
    state_success_body_html:
      'Revisa <strong>{email}</strong> en los próximos 5 minutos para recibir tu licencia. Para renovar, completa este mismo formulario en cualquier momento.',
    error_email_invalid: 'Ingresa una dirección de correo válida',
    error_fullName_required: 'El nombre completo es obligatorio',
    error_eula_required: 'Debes aceptar el EULA y la Política de privacidad',
    error_captcha_required: 'Por favor completa la verificación captcha',
    error_rate_limited:
      'Ya solicitaste una licencia recientemente. Inténtalo más tarde.',
    error_service_unavailable:
      'El servicio de emisión no está disponible en este momento. Intenta de nuevo en unos minutos o escribe a licensing@verbara.io.',
    error_generic:
      'Algo salió mal. Intenta de nuevo o escribe a licensing@verbara.io',
    what_you_get_title: 'Qué incluye',
    what_you_get_agents: 'Hasta 5 agentes licenciados',
    what_you_get_node: '1 nodo de clúster',
    what_you_get_duration: 'Licencia de 30 días, renovación gratuita',
    what_you_get_features:
      'Todas las funciones Pro (multi-tenant, analítica, marcador, AgentAssist, CallAnalytics)',
    what_you_get_mode: 'Si vence, tu aplicación sigue corriendo: tras un periodo de gracia se apagan funciones Pro como el dialer, la analítica y agent assist hasta que la renueves',
  },
  legal_eula: {
    title: 'Acuerdo de licencia de usuario final (EULA)',
    body: 'El EULA completo de Verbara Pro está siendo preparado por nuestros abogados. El archivo LICENSE actual del repositorio Verbara.Sdk.Pro (descargo de garantía, límite de responsabilidad, restricciones, ley aplicable: República de Colombia) rige el uso hasta que se publique el EULA formal. Para consultas de licenciamiento, escribe a licensing@verbara.io.',
  },
  legal_privacy: {
    title: 'Política de privacidad',
    body: 'Nuestra Política de privacidad está siendo preparada por nuestros abogados. Para consultas de protección de datos, escribe a legal@verbara.io. Este sitio usa Cloudflare Web Analytics (sin cookies, sin huella digital, anónimo).',
  },
  legal_terms: {
    title: 'Términos de servicio',
    body: 'Los Términos de servicio de la marca Verbara y del sitio verbara.io están siendo preparados. Para consultas comerciales, escribe a licensing@verbara.io.',
  },
};

const en_US: Messages = {
  meta: {
    site_title: 'Verbara — Open-core honest omnichannel contact-center software',
    site_description:
      'Verbara is omnichannel contact-center software, licensed for each company to install and operate on its own infrastructure. Open-core: auditable engine and commercial overlays, no per-minute fees.',
  },
  nav: {
    pricing: 'Pricing',
    developer_license: 'Free license',
    github: 'GitHub',
    solutions: 'Solutions',
    solutions_cc: 'Contact Center',
    solutions_voiceai: 'Voice AI',
    solutions_omnichannel: 'Omnichannel',
    solutions_programmable_telephony: 'Programmable telephony',
    solutions_all: 'See all solutions →',
  },
  footer: {
    tagline: 'Verbara is omnichannel contact-center software, licensed for each company to install and operate on its own infrastructure.',
    column_resources: 'Resources',
    resources_contact_sales: 'Contact sales',
    column_legal: 'Legal',
    legal_eula: 'EULA',
    legal_privacy: 'Privacy',
    legal_terms: 'Terms',
    copyright: '© 2026 Harol A. Reina H. and Verbara Contributors.',
    trademark:
      'Verbara™. "Asterisk" is a registered trademark of Sangoma Technologies / Digium; Verbara is an independent project.',
    column_solutions: 'Solutions',
    column_stack: 'Stack',
    solutions_cc: 'Contact Center',
    solutions_voiceai: 'Voice AI',
    solutions_omnichannel: 'Omnichannel',
    solutions_programmable_telephony: 'Programmable telephony',
  },
  landing: {
    hero_title: 'The honest open-core contact center.',
    hero_subtitle:
      'Apache 2.0 auditable engine + commercial Pro overlays. It installs on your infrastructure. We do not offer a hosted service. No per-minute fees, no lock-in.',
    cta_developer: 'Get free developer license',
    cta_pricing: 'See pricing',
    why_title: 'Why Verbara?',
    why_subtitle:
      'Twilio, Genesys, and Five9 charge per-minute or $115–249/agent/month and keep your data. Vicidial is free but its UX is from 2008. Verbara closes the gap.',
    why_b1_title: 'Auditable',
    why_b1_body:
      'Apache 2.0 backend, Apache 2.0 frontend, MIT SDK. Your security team can read every line before you buy.',
    why_b2_title: 'On your infrastructure',
    why_b2_body:
      'Run everything in your data center or your cloud, with your own Asterisk and trunks. Verbara runs no hosted service: the installation and the data are yours, no lock-in.',
    why_b3_title: 'No per-minute fees',
    why_b3_body:
      'Twilio charges $0.014–0.045 per call minute and per message. Verbara connects directly to your PBX (Asterisk) — pay only your telco.',
    stack_title: 'The open-core stack',
    stack_subtitle:
      'Four repositories, one ecosystem. Each with the right license for its role.',
    stack_role_sdk:
      'Telephony primitives (AMI / AGI / ARI / Live API / Sessions / Voice AI) — community attractor',
    stack_role_web: 'Operator UI (admin / agent / analytics / operations)',
    stack_role_platform: 'Backend application — full contact-center engine',
    stack_role_pro:
      'Enterprise overlays (multi-tenant, analytics, cluster, licensing)',
  },
  home: {
    hero_eyebrow: 'MIT SDK · Apache Platform · 0 vulns',
    hero_h1_pre: 'The comms runtime you can',
    hero_h1_accent: 'audit, self-host, own.',
    hero_sub: 'Verbara is omnichannel contact-center software, licensed for each company to install and operate on its own infrastructure. Open-core: auditable engine and commercial overlays, no per-minute fees. Asterisk-native: contact center, voice AI, omnichannel, and more on one auditable stack, in your data center or your cloud.',
    hero_cta_primary: 'Run the stack →',
    hero_cta_secondary: 'See solutions →',
    hero_cta_dev_license: 'or get a developer license — free, signed, valid 30 days →',
    hero_trust_packages: '27 SDK packages',
    hero_trust_tests: '2,893 unit tests',
    hero_trust_vulns: '0 vulnerable packages',
    hero_trust_oss: 'Open source on GitHub',
    hero_trust_signed: 'Cosign-signed images',
    solutions_eyebrow: 'Solutions',
    solutions_h2: 'Four shapes of the same runtime.',
    solutions_card_cc_eyebrow: 'Human voice',
    solutions_card_cc_title: 'Contact Center',
    solutions_card_cc_sub: 'Full omnichannel operation with native AI, dialer, and agent assist.',
    solutions_card_cc_cta: 'See solution →',
    solutions_card_voiceai_eyebrow: 'AI voice',
    solutions_card_voiceai_title: 'Voice AI',
    solutions_card_voiceai_sub: 'Voicebots and inbound AI agents on top of your Asterisk PBX.',
    solutions_card_voiceai_cta: 'See solution →',
    solutions_card_omnichannel_eyebrow: 'Messaging',
    solutions_card_omnichannel_title: 'Omnichannel',
    solutions_card_omnichannel_sub: 'WhatsApp, SMS, email, web — eleven channels in one inbox.',
    solutions_card_omnichannel_cta: 'See solution →',
    solutions_card_programmable_telephony_eyebrow: 'Telephony',
    solutions_card_programmable_telephony_title: 'Programmable telephony',
    solutions_card_programmable_telephony_sub: 'Programmable API on top of Asterisk. No per-minute fees.',
    solutions_card_programmable_telephony_cta: 'See solution →',

    ap_eyebrow: 'What you replace',
    ap_h2_pre: 'Stop renting your contact center.',
    ap_h2_accent: 'Start running it.',
    ap_sub: 'Verbara is built where the trade-offs of incumbents become non-negotiable: code, sovereignty, total cost.',
    ap_col_verbara: 'Verbara',
    ap_col_genesys: 'Genesys / Five9',
    ap_col_asterisk: 'Asterisk + scripts',
    ap_col_vicidial: 'VICIdial / FreePBX',
    ap_row_source: 'Source available',
    ap_row_selfhost: 'Self-host option',
    ap_row_modern_ui: 'Modern operator UI',
    ap_row_ai: 'AI agent pipeline',
    ap_row_multitenant: 'Multi-tenant + clustering',
    ap_row_latam: 'LATAM-default (ES/PT)',

    hiw_eyebrow: 'How it works',
    hiw_h2: 'Five components, one stack, every layer auditable.',
    hiw_caption: "SDK and Platform are open. Pro adds licensed enterprise overlays. Web is your operators' UI.",
    hiw_box_asterisk: 'Asterisk PBX',
    hiw_box_asterisk_label: 'upstream',
    hiw_box_sdk: 'Verbara.Sdk',
    hiw_box_pro: 'Verbara.Sdk.Pro',
    hiw_box_platform: 'Verbara.Platform',
    hiw_box_web: 'Verbara.Platform.Web',

    cp_eyebrow: 'Read the source',
    cp_h2_pre: 'Real code. Real tests.',
    cp_h2_accent: 'No vaporware.',
    cp_filename: 'Program.cs',
    cp_caption: 'Uses Verbara.Sdk 2.1.0 — dotnet add package Verbara.Sdk →',
    cp_card_packages_value: '27',
    cp_card_packages_label: 'SDK packages',
    cp_card_tests_value: '2,893',
    cp_card_tests_label: 'unit tests passing',
    cp_card_vulns_value: '0',
    cp_card_vulns_label: 'vulnerable packages',
    cp_card_aot_value: '.NET 10 AOT',
    cp_card_aot_label: 'native ahead-of-time',

    pt_eyebrow: 'Pricing',
    pt_h2: 'Free to evaluate. A self-host license when you scale.',
    pt_card_free_title: 'Free / Dev',
    pt_card_free_tagline: 'Tier 0 + Tier 0.5',
    pt_card_free_price: '$0',
    pt_card_free_cta: 'See OSS license →',
    pt_card_self_title: 'Self-Serve',
    pt_card_self_tagline: 'Tier 1 own use · Tier 2 for your clients',
    pt_card_self_price: 'from $25,500/year',
    pt_card_self_cta: 'See self-host plans →',
    pt_card_self_badge: 'Recommended',
    pt_card_ent_title: 'Enterprise',
    pt_card_ent_tagline: 'Tier 5 white-label · support plans',
    pt_card_ent_price: 'Contact sales',
    pt_card_ent_cta: 'Talk to sales →',

    faq_eyebrow: 'FAQ',
    faq_h2: 'Direct answers.',
    faq_q1: 'Do I need an Asterisk install before adopting Verbara?',
    faq_a1: "Yes. Verbara is built on Asterisk PBX as its telephony substrate — we don't replace it, we modernize the operator UX, the AI pipeline, and the Pro overlays around it. If you don't have Asterisk, you deploy it alongside Verbara (one-time, well-documented setup). If you already run Asterisk, Verbara connects to your existing dialplan and config. This applies for any use-case: contact center, voice AI, omnichannel, or programmable telephony.",
    faq_q2: 'Does this run on Kubernetes?',
    faq_a2: "Yes. The Platform is K8s-native — multi-tenant, multi-cluster ready in Tier 2 and up. Helm charts ship in Verbara.Sdk.Pro. You can also run it on a single VM with Docker Compose if your scale doesn't justify K8s yet — the stack is portable, no hidden cloud-only dependencies.",
    faq_q3: 'What happens to my deployment if I stop paying for Pro?',
    faq_a3: "The OSS engine (SDK MIT + Platform Apache) keeps running indefinitely — no kill switch, no cloud check. When your license expires and the grace period ends you lose the value-add Pro features: predictive dialer, agent assist, analytics, call analytics, CSAT, event store and advanced/AI typification. What keeps the service standing is never switched off: multi-tenant, routing, realtime and clustering keep working, and so do conversations. Data and audit logs stay yours. We can't and won't disable an installation you stopped paying for; we just stop shipping new Pro releases to it.",
    faq_q4: 'Is there an SLA on the OSS edition?',
    faq_a4: 'No. The OSS edition (Tier 0) is community-supported via GitHub issues and the public Discord, with best-effort response times. The self-hosted commercial tiers include email (Tier 1) or email + Slack (Tier 2) support, with target response times, not committed ones. If you need committed response times, there are the Business Support plan (business hours, first response to a critical incident within 4 business hours) and the Enterprise Support plan (24/7, first response to a critical incident within 1 hour, an assigned technical contact), priced through sales. Verbara runs on your infrastructure, so we commit to response times, never to uptime.',
    faq_q5: 'Is LATAM (ES, PT) a first-class citizen or a translated afterthought?',
    faq_a5: 'First-class. The default locale is es-419 (Spanish for LATAM) — verbara.io/ serves Spanish, the English version lives at /en-US/. Documentation, support, and product UI are authored in three locales (es-419, en-US, pt-BR) with parity enforced in CI. Examples in pricing, case material, and tier names lean toward LATAM contexts (BPOs, telcos). Verbara is built by people who think in Spanish.',
    faq_q6: 'Where do I start based on my use-case?',
    faq_a6: "Each solution has its own page with code, anti-positioning, and use-case-specific FAQ: contact-center for BPO/telco, voice-ai for inbound voicebots, omnichannel for WhatsApp/SMS/email, programmable-telephony for embedded programmable telephony. Grab a Pro Developer license (Tier 0.5, free, 30 days) that unlocks Pro features for internal use, with up to 5 licensed agents — evaluate the use-case that fits without commitment.",
    faq_q7: 'How do I verify the image I deploy is the real one?',
    faq_a7: 'Every Verbara Platform image (api, realtime, renderer, mail, web) is cosign-signed and pinned by manifest-list digest — the exact value cosign signs. Verify any image with the public key we publish at verbara.io/keys/cosign.pub: `cosign verify --key https://verbara.io/keys/cosign.pub --insecure-ignore-tlog ghcr.io/verbara/platform/api:vX.Y.Z`. The Helm chart pins the api and realtime images by digest, and ships a Kyverno policy that verifies the cosign signature at pod admission: it is optional (it needs Kyverno ≥ 1.11 in your cluster) and disabled by default. Tier 2 and Tier 5 annual licenses (.lic) carry what you are entitled to use — tier, features, licensed agents and expiry — not a list of image digests. A daily cron re-verifies the published digests against the registry and alerts us if any one mutates.',

    final_h2_pre: 'Stop renting your comms stack.',
    final_h2_accent: 'Start running it.',
    final_sub: '30-day developer license, signed, free. No credit card.',
    final_cta: 'Get a developer license →',
  },
  pricing: {
    title: 'Pricing',
    subtitle:
      'Open-core honest software — pay for the engine, never for the UI or backend base.',
    cta_developer: 'Get free developer license',
    cta_buy: 'Buy (coming soon)',
    cta_sales: 'Talk to sales',
    cta_community: 'View on GitHub',
    popular_badge: 'Most popular',
    evaluators_badge: 'For evaluators',
    tier_0_name: 'Community',
    tier_0_price: 'Free',
    tier_0_tagline: 'Open-source self-host. No Pro key.',
    tier_0_f1: 'Verbara Sdk (MIT) — full base SDK',
    tier_0_f2: 'Self-host Platform + Web (Apache 2.0)',
    tier_0_f3: 'No Pro features',
    tier_0_f4: 'Community support (GitHub issues)',
    tier_05_name: 'Pro Developer',
    tier_05_price: 'Free',
    tier_05_tagline: 'Pro features for internal use and evaluation. Auto-issued.',
    tier_05_f1: 'All Pro features unlocked',
    tier_05_f2: '≤5 agents · ≤1 node',
    tier_05_f3: '30-day rolling, free renewal',
    tier_05_f4: 'Never blocks by agent count',
    tier_1_name: 'Pro Self-Host Startup',
    tier_1_price: '$5,000 / yr',
    tier_1_tagline: 'Restricted feature set. For your own operation, not for serving third-party clients.',
    tier_1_f1: 'Cluster, Dialer, EventStore, Routing, Realtime',
    tier_1_f2: 'Single-tenant only',
    tier_1_f3: '≤25 licensed agents · 1 cluster',
    tier_1_f4: 'Email support · 48h target response',
    tier_2_name: 'Pro Self-Host Business',
    tier_2_price: 'from $25,500 / yr · 50 licensed agents',
    tier_2_tagline: 'All Pro features. Multi-tenant. Multi-cluster.',
    tier_2_f1: 'All Pro features (incl. AgentAssist, CallAnalytics)',
    tier_2_f2: 'Multi-tenant isolation',
    tier_2_f3: '≤500 licensed agents per deployment · multi-cluster',
    tier_2_f4: 'Email + Slack · 24h target response',
    support_business_name: 'Business Support',
    support_business_price: 'Contact sales',
    support_business_tagline: 'Business-hours support for your self-hosted installation.',
    support_business_f1: 'Business-hours support',
    support_business_f2: 'First response to a critical incident within 4 business hours',
    support_business_f3: 'We commit to response times, never to uptime',
    support_business_f4: 'Your installation runs on your infrastructure',
    support_enterprise_name: 'Enterprise Support',
    support_enterprise_price: 'Contact sales',
    support_enterprise_tagline: '24/7 support with an assigned technical contact.',
    support_enterprise_f1: '24/7 support',
    support_enterprise_f2: 'First response to a critical incident within 1 hour',
    support_enterprise_f3: 'Assigned technical contact',
    support_enterprise_f4: 'We commit to response times, never to uptime',
    tier_5_name: 'White-label / OEM',
    tier_5_price: 'Tier 2 bands ×1.6 · $60,000 / yr minimum',
    tier_5_tagline: 'Self-host. Branding removal. No rev share.',
    tier_5_f1: 'All Tier 2 features +',
    tier_5_f2: 'Custom theming + branding removal',
    tier_5_f3: 'Reseller agreement',
    tier_5_f4: 'Dedicated partner support',
    hero_h1: 'Pick the tier that matches how you operate.',
    hero_sub: 'Free to evaluate. Self-host with a license when you ship. Support plans when you need committed response times.',

    group_free_label: 'Free · evaluators · OSS users',
    group_self_label: 'Self-host · pay-once-per-year',
    group_support_label: 'Support plans · contact sales',

    matrix_eyebrow: 'Compare features',
    matrix_h2: 'Every feature, every tier — no asterisks.',

    matrix_feat_oss_source: 'SDK + Platform open-source',
    matrix_feat_pro_features: 'Pro feature set',
    matrix_feat_multitenant: 'Multi-tenant',
    matrix_feat_clustering: 'Clustering / multi-cluster',
    matrix_feat_support: 'Support',
    matrix_feat_max_agents: 'Max licensed agents',
    matrix_feat_audit_retention: 'Audit log retention',
    matrix_feat_whitelabel: 'White-label / OEM rights',
    matrix_feat_supply_chain: 'Supply-chain verification',

    matrix_support_community: 'community',
    matrix_support_dedicated: 'dedicated',

    faq_q1: 'Can I upgrade or downgrade tiers?',
    faq_a1: 'Up, anytime; down, at renewal. Features adjust to match the tier change, and data and config persist. On self-host, moving into the next licensed-agent band never blocks the operation: we invoice the difference prorated to renewal, reissue the licence, and never bill backwards; moving down a band takes effect at renewal.',
    faq_q2: 'Is there an annual discount?',
    faq_a2: 'Self-host tiers (1, 2) are billed annually in advance, on a 12-month minimum and a 50 licensed-agent minimum — there is no monthly version. Tier 5 (white-label/OEM) is annual too: Tier 2 bands ×1.6.',
    faq_q3: 'Do you offer a non-profit or academic discount?',
    faq_a3: 'Yes. Registered non-profits and accredited universities get 50% off the base band of the tier — on Tier 2, the first 25 licensed agents; bands above that are list price. It does not apply to Tier 5 or to the implementation package. Send your license proof + organization paperwork to licensing@verbara.io.',
    best_for_label: 'Best for',
    best_for_t0: 'Voice AI · Programmable telephony · CC (≤5 agents eval)',
    best_for_t0_5: 'Any use-case under 30-day evaluation',
    best_for_t1: 'Your own operation',
    best_for_t2: 'Multi-tenant CC · Omnichannel · Production Voice AI',
    best_for_support_business: 'Teams running their installation in business hours',
    best_for_support_enterprise: '24/7 operations · Enterprise CC',
    best_for_t5: 'White-label programmable telephony · Vertical resellers',
    subtitle_2: 'Any tier serves any use-case — the difference is scale, multi-tenant, and support.',
  },
  usecases: {
    index_eyebrow: 'Solutions',
    index_h1_pre: 'One runtime,',
    index_h1_accent: 'four shapes.',
    index_sub: 'The same open-core engine serves four distinct use-cases. Pick the one that matches how you operate.',

    cc_index_eyebrow: 'Human voice',
    cc_index_title: 'Contact Center',
    cc_index_sub: 'Full omnichannel operation with native AI, predictive dialer, and real-time agent assist.',
    cc_index_cap1: 'Multi-tenant + clustering',
    cc_index_cap2: 'Post-call speech analytics (coming soon)',
    cc_index_cap3: 'Wallboard + SLA tracking',
    cc_index_cta: 'See solution →',

    voiceai_index_eyebrow: 'AI voice',
    voiceai_index_title: 'Voice AI',
    voiceai_index_sub: 'Voicebots and inbound AI agents on your Asterisk PBX. No SIP gymnastics.',
    voiceai_index_cap1: '6 STT · 6 TTS · OpenAI Realtime bridge',
    voiceai_index_cap2: 'Smart Turn detection + barge-in',
    voiceai_index_cap3: 'Self-hosted on your infrastructure',
    voiceai_index_cta: 'See solution →',

    omnichannel_index_eyebrow: 'Messaging',
    omnichannel_index_title: 'Omnichannel',
    omnichannel_index_sub: 'Eleven channels in one inbox. WhatsApp Meta direct, no middlemen.',
    omnichannel_index_cap1: '11 connectors · WhatsApp 24h window',
    omnichannel_index_cap2: 'Flows DAG with LLM nodes',
    omnichannel_index_cap3: 'Multi-tenant white-label',
    omnichannel_index_cta: 'See solution →',

    programmable_telephony_index_eyebrow: 'Telephony',
    programmable_telephony_index_title: 'Programmable telephony',
    programmable_telephony_index_sub: 'AMI · AGI · ARI · Live API. Telephony as a library, not a rented service.',
    programmable_telephony_index_cap1: 'No per-minute fees',
    programmable_telephony_index_cap2: 'Multi-server federation',
    programmable_telephony_index_cap3: 'Activities state-machines',
    programmable_telephony_index_cta: 'See solution →',

    cc_hero_eyebrow: 'Solution · Contact Center',
    cc_hero_h1_pre: 'The contact center your security team',
    cc_hero_h1_accent: 'can actually read.',
    cc_hero_sub: 'For BPO ops leads, telco product owners, and MSP/integrators running real traffic. Open-core end-to-end, no per-minute fees, multi-tenant from day one, with an in-browser WebRTC softphone.',
    cc_hero_cta_primary: 'Developer license →',
    cc_hero_cta_secondary: 'See CC pricing',
    cc_ap_eyebrow: 'What you replace',
    cc_ap_h2: 'Stop renting your contact center.',
    cc_ap_sub: 'Four incumbent categories — where Verbara closes each gap.',
    cc_ap_col_verbara: 'Verbara',
    cc_ap_col_a: 'Genesys / Five9',
    cc_ap_col_b: 'Asterisk + scripts',
    cc_ap_col_c: 'VICIdial / FreePBX',
    cc_ap_row_1: 'Source available',
    cc_ap_row_2: 'Self-host',
    cc_ap_row_3: 'Modern UI',
    cc_ap_row_4: 'Native AI pipeline',
    cc_ap_row_5: 'Multi-tenant + clustering',
    cc_ap_row_6: 'Speech analytics (coming soon)',
    cc_ap_row_7: 'LATAM-default (ES/PT)',
    cc_ap_row_8: 'In-browser WebRTC softphone',
    cc_ap_row_9: 'Trunk/DID config from the UI',
    cc_cp_eyebrow: 'Read the code',
    cc_cp_h2: 'CC operation as real code.',
    cc_cp_filename: 'CallCenterHost.cs',
    cc_cp_caption: 'Verbara.Platform — CC API bootstrap with multi-tenant + Pro features →',
    cc_faq_eyebrow: 'FAQ · Contact Center',
    cc_faq_h2: 'Operator questions.',
    cc_faq_q1: 'How many agents does it support, and how are they counted?',
    cc_faq_a1: 'We count licensed agents, not connections: every enabled agent identity of every client, whether or not they log in, and anyone who serves; the deployment pays for the day of the month with the most counting at once, across all of its clients. Tier 1 self-host caps at 25; Tier 2 goes to 500 per deployment with multi-cluster, and beyond that only by contract after a load test. The cap is licensing, not technical — the engine scales horizontally with Pro clustering.',
    cc_faq_q2: 'Multi-tenant for BPOs?',
    cc_faq_a2: 'Yes, from Tier 2 self-host. Strict per-tenant isolation, per-tenant skill routing, cross-tenant admin impersonation. Each BPO client sees only their data and their agents.',
    cc_faq_q3: 'Compatibility with my existing PBX?',
    cc_faq_a3: 'If your PBX is Asterisk (any version 16+), Verbara connects to your dialplan via AMI/ARI. If your PBX is Cisco/Avaya, you need a SIP gateway to Asterisk; the most common ones are documented.',
    cc_faq_q4: 'Do my agents need a desk phone or an installed softphone?',
    cc_faq_a4: 'No. Verbara ships a WebRTC softphone inside the agent workspace: they take and make calls straight from the browser, with no desk phone and no softphone software to install and maintain. The agent opens the URL, registers their extension, and they are on the line — ideal for remote teams and BPOs that would rather not manage hardware or per-seat softphone profiles.',
    cc_faq_q5: 'Do I have to edit the Asterisk dialplan to connect trunks and numbers?',
    cc_faq_a5: 'No. SIP trunks and DIDs are configured from the admin UI with a guided wizard, including a connectivity test that validates trunk registration before you put production traffic on it. No hand-editing dialplan files, no Asterisk restart for each change. If you prefer raw dialplan, it is still your Asterisk — but most day-to-day operation no longer requires it.',
    cc_faq_q6: 'What happens if an agent loses internet or closes the tab mid-shift?',
    cc_faq_a6: "Verbara detects it. A liveness heartbeat identifies the disconnected or \"zombie\" agent and reacts: orphaned digital work (chats, WhatsApp, email) is automatically re-queued to the front of its queue for the next live agent, and if a voice call drops with the customer still on the line, the customer gets a priority callback to the next available agent in their origin queue. On top of that, you set concurrent capacity limits per channel plus a MaxTotal across async channels, with a per-tenant default and per-agent override — so no one gets over-assigned.",
    cc_pp_eyebrow: 'CC pricing',
    cc_pp_h2: 'Which tier do you need?',
    cc_pp_body: 'Tier 1 ($5k/yr) for your own operation: single-tenant, ≤25 licensed agents. Tier 2 (from $25,500/yr · 50 licensed agents) to serve your clients: multi-tenant + multi-cluster. Enterprise Support if your operation needs a 24/7 response.',
    cc_pp_cta: 'See full pricing →',
    cc_final_h2_pre: 'The CC',
    cc_final_h2_accent: 'you can audit.',
    cc_final_sub: '30-day signed developer license, free. Evaluate every Pro feature with no commitment.',

    voiceai_hero_eyebrow: 'Solution · Voice AI',
    voiceai_hero_h1_pre: 'Inbound voicebots',
    voiceai_hero_h1_accent: 'on your PBX.',
    voiceai_hero_sub: 'Native STT, TTS, and turn-taking on top of Asterisk. No SIP gymnastics, no per-minute, no voice-vendor lock-in.',
    voiceai_hero_cta_primary: 'Developer license →',
    voiceai_hero_cta_secondary: 'See the code',
    voiceai_ap_eyebrow: 'What you replace',
    voiceai_ap_h2: 'Voicebots without renting the voice.',
    voiceai_ap_sub: 'Cloud voicebot platforms charge per minute and lock you into one vendor stack. Verbara does the opposite.',
    voiceai_ap_col_verbara: 'Verbara',
    voiceai_ap_col_a: 'Vapi',
    voiceai_ap_col_b: 'Bland.ai · Retell',
    voiceai_ap_col_c: 'Pipecat (OSS)',
    voiceai_ap_closed_cloud: '✗ closed cloud service',
    voiceai_ap_row_1: 'Open-core',
    voiceai_ap_row_2: 'Full self-host',
    voiceai_ap_row_3: 'Asterisk-native (no SIP gymnastics)',
    voiceai_ap_row_4: 'Multi-tenant',
    voiceai_ap_row_5: '6 STT + 6 TTS swappables',
    voiceai_ap_row_6: 'OpenAI Realtime bridge',
    voiceai_ap_row_7: 'Smart Turn + barge-in',
    voiceai_cp_eyebrow: 'Read the code',
    voiceai_cp_h2: 'A voicebot in 30 lines.',
    voiceai_cp_filename: 'VoiceAgent.cs',
    voiceai_cp_caption: 'Verbara.Sdk.VoiceAI — Deepgram + ElevenLabs agent answering an Asterisk call →',
    voiceai_faq_eyebrow: 'FAQ · Voice AI',
    voiceai_faq_h2: 'Builder questions.',
    voiceai_faq_q1: 'Which STT/TTS providers does it support?',
    voiceai_faq_a1: 'STT: Deepgram, Google, Whisper, Azure, Cartesia, AssemblyAI, Speechmatics. TTS: ElevenLabs Flash 2.5, Deepgram Aura 2, LMNT, Azure, Cartesia, Speechmatics. Plus a direct bridge to the OpenAI Realtime API. Swappable via configuration, no recompile.',
    voiceai_faq_q2: 'What is the end-to-end latency?',
    voiceai_faq_a2: 'With Smart Turn detection + Deepgram Nova + ElevenLabs Flash 2.5 + barge-in: ~600ms p95 from human end-of-utterance to first TTS phoneme, measured on dedicated infra at VU 100. Exact latency depends on your infra and upstream LLM.',
    voiceai_faq_q3: 'Do I need my own telephony?',
    voiceai_faq_a3: "Yes. You need an Asterisk PBX so the SDK can receive audio (yours, a customer's, or deployed alongside Verbara) plus your own SIP trunks. Verbara does not offer managed telephony: your operation always brings the Asterisk and the trunks.",
    voiceai_faq_q4: 'How do I escalate to human agents when the voicebot transfers?',
    voiceai_faq_a4: 'The voicebot runs on the same runtime as the contact center, so an escalation to a human lands on a real agent using the in-browser WebRTC softphone — no desk phone, no install. And if that agent loses connectivity mid-transfer, presence liveness detects it and fires a priority callback to the customer toward the next live agent. AI voice and human voice share one queue; they are not two products taped together.',
    voiceai_pp_eyebrow: 'Voice AI pricing',
    voiceai_pp_h2: 'Where do you start?',
    voiceai_pp_body: 'Tier 0 community is free for evaluation with the MIT SDK directly. Tier 0.5 (Pro Developer, free 30 days) for every Pro feature. Tier 1+ when you ship to single-tenant production.',
    voiceai_pp_cta: 'See full pricing →',
    voiceai_final_h2_pre: 'Voicebots',
    voiceai_final_h2_accent: 'without rent.',
    voiceai_final_sub: '30-day signed developer license, free. MIT SDK — read it end-to-end before adopting.',

    omnichannel_hero_eyebrow: 'Solution · Omnichannel',
    omnichannel_hero_h1_pre: 'Eleven channels,',
    omnichannel_hero_h1_accent: 'one inbox.',
    omnichannel_hero_sub: 'WhatsApp Meta direct (no intermediate BSP), SMS, email, WebChat, Telegram, IG, Messenger, and more. Multi-tenant, with Flows DAG and LLM nodes.',
    omnichannel_hero_cta_primary: 'Developer license →',
    omnichannel_hero_cta_secondary: 'See the code',
    omnichannel_ap_eyebrow: 'What you replace',
    omnichannel_ap_h2: 'Eleven channels without per-message fees.',
    omnichannel_ap_sub: 'Cloud messaging platforms charge per message + per provider + per channel. Verbara unifies them.',
    omnichannel_ap_col_verbara: 'Verbara',
    omnichannel_ap_col_a: 'Twilio Conv.',
    omnichannel_ap_col_b: 'Sinch · MessageBird',
    omnichannel_ap_col_c: 'Chatwoot (OSS)',
    omnichannel_ap_row_1: 'Open-core',
    omnichannel_ap_row_2: 'Self-host',
    omnichannel_ap_row_3: '11 out-of-box connectors',
    omnichannel_ap_row_4: 'WhatsApp Meta direct',
    omnichannel_ap_row_5: 'Flows DAG with LLM nodes',
    omnichannel_ap_row_6: 'Multi-tenant white-label',
    omnichannel_ap_row_7: 'Native voice integrated',
    omnichannel_cp_eyebrow: 'Read the code',
    omnichannel_cp_h2: 'One queue for everything.',
    omnichannel_cp_filename: 'OmnichannelRouter.cs',
    omnichannel_cp_caption: 'Verbara.Platform — WhatsApp + SMS + WebChat in a Flow DAG with 1 LLM node →',
    omnichannel_faq_eyebrow: 'FAQ · Omnichannel',
    omnichannel_faq_h2: 'Messaging questions.',
    omnichannel_faq_q1: 'WhatsApp Business API direct or via BSP?',
    omnichannel_faq_a1: 'Direct to Meta. Verbara implements the WhatsApp Business Cloud API with HMAC verification and 24h window handling. You get your own Business Account, no BSP between you and Meta. Approved templates are managed via Flows.',
    omnichannel_faq_q2: 'Does it support SMS bulk with regional providers?',
    omnichannel_faq_a2: 'Yes. The SMS connector is provider-agnostic with a Twilio provider included by default, plus segment calculation. For LATAM, regional providers (Infobip, Movile, etc.) connect by implementing an IProvider — a few hours of work.',
    omnichannel_faq_q3: 'How are cross-channel conversations routed?',
    omnichannel_faq_a3: 'The Conversations module correlates by contact: if a customer writes via WhatsApp and then via email, both hits land in the same conversation with a unified timeline. Routing is by skill/queue/team, not by channel — the operator sees the full history.',
    omnichannel_faq_q4: 'How many concurrent conversations can one agent handle?',
    omnichannel_faq_a4: 'You decide. Concurrent capacity is configurable per channel (chat, email, SMS, voice) plus a MaxTotal across async channels, with a per-tenant default and per-agent override — a senior can carry more chats than a junior without touching anyone else. And if an agent disconnects, their in-flight digital work is re-queued to the front of its queue for the next live agent, so load does not get stuck in a dead tab.',
    omnichannel_pp_eyebrow: 'Omnichannel pricing',
    omnichannel_pp_h2: 'Which tier do you need?',
    omnichannel_pp_body: 'Tier 0 community for self-host evaluation. Tier 2 (from $25,500/yr · 50 licensed agents) to run your own multi-tenant service. Support plans with committed response times, on request.',
    omnichannel_pp_cta: 'See full pricing →',
    omnichannel_final_h2_pre: 'Eleven channels,',
    omnichannel_final_h2_accent: 'no per-message fees.',
    omnichannel_final_sub: '30-day signed developer license, free. WhatsApp Meta direct, no middlemen.',

    programmable_telephony_hero_eyebrow: 'Solution · Programmable telephony',
    programmable_telephony_hero_h1_pre: 'Telephony as a library,',
    programmable_telephony_hero_h1_accent: 'not as a rental.',
    programmable_telephony_hero_sub: 'AMI · AGI · ARI · Live API · Activities. MIT SDK with multi-server federation, no per-minute fees. Your Asterisk, your telco, your code.',
    programmable_telephony_hero_cta_primary: 'dotnet add package Verbara.Sdk',
    programmable_telephony_hero_cta_secondary: 'See the code',
    programmable_telephony_ap_eyebrow: 'What you replace',
    programmable_telephony_ap_h2: 'Programmable telephony without per-minute fees.',
    programmable_telephony_ap_sub: 'Cloud telephony platforms charge $0.014–0.045 per minute and lock you into their SIP. Verbara connects direct to your telco.',
    programmable_telephony_ap_col_verbara: 'Verbara',
    programmable_telephony_ap_col_a: 'Twilio',
    programmable_telephony_ap_col_b: 'Vonage · Plivo',
    programmable_telephony_ap_col_c: 'Jambonz (OSS)',
    programmable_telephony_ap_row_1: 'Open-core MIT',
    programmable_telephony_ap_row_2: 'No per-minute fees',
    programmable_telephony_ap_row_3: 'Asterisk-native',
    programmable_telephony_ap_row_4: 'Multi-server federation',
    programmable_telephony_ap_row_5: 'Activities state-machines',
    programmable_telephony_ap_row_6: 'Barge-in + turn-taking',
    programmable_telephony_ap_row_7: 'Multi-tenant licensing',
    programmable_telephony_cp_eyebrow: 'Read the code',
    programmable_telephony_cp_h2: 'Outbound call + bridge + record.',
    programmable_telephony_cp_filename: 'OutboundCallExample.cs',
    programmable_telephony_cp_caption: 'Verbara.Sdk.Ari — places outbound call, bridges two channels, records the result →',
    programmable_telephony_faq_eyebrow: 'FAQ · Programmable telephony',
    programmable_telephony_faq_h2: 'Telephony questions.',
    programmable_telephony_faq_q1: 'Do I need to run my own Asterisk?',
    programmable_telephony_faq_a1: 'Yes. Verbara is a library on top of Asterisk; you run the PBX (yours, on-prem or in cloud) and connect the SDK via AMI/ARI. Verbara does not offer managed telephony: you always bring the Asterisk and the trunks.',
    programmable_telephony_faq_q2: 'Which codecs does it support?',
    programmable_telephony_faq_a2: 'The SDK passes the audio Asterisk delivers — it supports whatever codecs your Asterisk supports (G.711, G.722, Opus, PCM, etc.). The VoiceAI pipeline does internal resampling between formats when the LLM/TTS needs 16kHz PCM.',
    programmable_telephony_faq_q3: 'What scale of multi-server federation?',
    programmable_telephony_faq_a3: 'VerbaraServerPool supports arbitrary Asterisk servers with failover and routing by channel/tenant. We have validated pools of up to 8 nodes in R5.5 production validation; beyond that depends on your PBX infrastructure.',
    programmable_telephony_faq_q4: 'How do I embed voice for humans, not just APIs?',
    programmable_telephony_faq_a4: 'Beyond AMI/AGI/ARI/Live API for your programmable telephony, the Platform ships a WebRTC softphone inside the full agent workspace — an operator seat in the browser, not just loose WebRTC audio. Agents take and make calls with no desk phone and no softphone to install. And you wire SIP trunks and DIDs from the UI with a guided wizard and connectivity test, no hand-edited dialplan. The raw primitives stay there when you want to build; the human seat is ready when you need it.',
    programmable_telephony_pp_eyebrow: 'Programmable telephony pricing',
    programmable_telephony_pp_h2: 'What do you need to license?',
    programmable_telephony_pp_body: 'Tier 0 community free with the MIT SDK directly (community telephony primitives included). Tier 1 unlocks a restricted set of Pro features, for internal use only: clustering, dialer, event store, routing, realtime, AI-assisted advanced typification and CSAT surveys — no multi-tenant, no agent assist. To serve your own clients on your installation, Tier 2. Tier 5 white-label for resellers.',
    programmable_telephony_pp_cta: 'See full pricing →',
    programmable_telephony_final_h2_pre: 'Telephony',
    programmable_telephony_final_h2_accent: 'you actually own.',
    programmable_telephony_final_sub: '30-day signed developer license, free. MIT SDK — the foundation is yours forever.',
  },
  developer_license: {
    title: 'Free Pro Developer license',
    subtitle:
      'Evaluate the full Verbara Pro feature set with no sales contact. 30-day rolling renewal.',
    coming_soon_title: 'Self-service coming soon',
    coming_soon_body:
      'The Tier 0.5 self-issue portal launches with our public release. In the meantime, email licensing@verbara.io to receive a manually-issued developer license — we usually respond within 24 hours.',
    contact_label: 'Contact licensing@verbara.io',
    form_email_label: 'Email address',
    form_email_placeholder: 'you@company.com',
    form_fullName_label: 'Full name',
    form_fullName_placeholder: 'Alice Smith',
    form_company_label: 'Company (optional)',
    form_company_placeholder: 'Acme Corp',
    form_useCase_label: 'Use case (optional)',
    form_useCase_placeholder: 'Briefly describe how you plan to evaluate Verbara Pro',
    form_eula_label: 'I accept the EULA and the Privacy Policy',
    form_submit: 'Request free license',
    state_submitting: 'Sending…',
    state_success_title: 'Request received',
    state_success_body_html:
      'Check <strong>{email}</strong> for your developer license within 5 minutes. To extend, request a renewal from this same form anytime.',
    error_email_invalid: 'Enter a valid email address',
    error_fullName_required: 'Full name is required',
    error_eula_required: 'You must accept the EULA and Privacy Policy',
    error_captcha_required: 'Please complete the captcha verification',
    error_rate_limited:
      'You already requested a license recently. Please try again later.',
    error_service_unavailable:
      'The issuance service is not available right now. Please try again in a few minutes or email licensing@verbara.io.',
    error_generic:
      'Something went wrong. Please try again or email licensing@verbara.io.',
    what_you_get_title: "What's included",
    what_you_get_agents: 'Up to 5 licensed agents',
    what_you_get_node: '1 cluster node',
    what_you_get_duration: '30-day license, free renewal',
    what_you_get_features:
      'All Pro features (multi-tenant, analytics, dialer, AgentAssist, CallAnalytics)',
    what_you_get_mode: 'If it expires, your application keeps running: after a grace period, Pro features such as the dialer, analytics and agent assist switch off until you renew',
  },
  legal_eula: {
    title: 'End-User License Agreement',
    body: 'The full Verbara Pro EULA is being prepared by counsel. The current LICENSE file in the Verbara.Sdk.Pro repository (warranty disclaimer, liability cap, restrictions, governing law: Republic of Colombia) governs use until the formal EULA ships. For licensing inquiries, email licensing@verbara.io.',
  },
  legal_privacy: {
    title: 'Privacy Policy',
    body: 'Our Privacy Policy is being prepared by counsel. For data-protection inquiries, email legal@verbara.io. This site uses Cloudflare Web Analytics (no cookies, no fingerprinting, fully anonymous).',
  },
  legal_terms: {
    title: 'Terms of Service',
    body: 'Terms of Service for the Verbara brand and the verbara.io site are being prepared. For sales inquiries, email licensing@verbara.io.',
  },
};

const pt_BR: Messages = {
  meta: {
    site_title: 'Verbara — Software open-core honesto para contact center omnichannel',
    site_description:
      'A Verbara é um software de contact center omnichannel, licenciado para que cada empresa o instale e opere em sua própria infraestrutura. Open-core: motor auditável e módulos comerciais, sem tarifas por minuto.',
  },
  nav: {
    pricing: 'Preços',
    developer_license: 'Licença gratuita',
    github: 'GitHub',
    solutions: 'Soluções',
    solutions_cc: 'Contact Center',
    solutions_voiceai: 'Voice AI',
    solutions_omnichannel: 'Omnichannel',
    solutions_programmable_telephony: 'Telefonia programável',
    solutions_all: 'Ver todas as soluções →',
  },
  footer: {
    tagline: 'A Verbara é um software de contact center omnichannel, licenciado para que cada empresa o instale e opere em sua própria infraestrutura.',
    column_resources: 'Recursos',
    resources_contact_sales: 'Contatar vendas',
    column_legal: 'Legal',
    legal_eula: 'EULA',
    legal_privacy: 'Privacidade',
    legal_terms: 'Termos',
    copyright: '© 2026 Harol A. Reina H. e contribuidores da Verbara.',
    trademark:
      'Verbara™. "Asterisk" é marca registrada de Sangoma Technologies / Digium; Verbara é um projeto independente.',
    column_solutions: 'Soluções',
    column_stack: 'Stack',
    solutions_cc: 'Contact Center',
    solutions_voiceai: 'Voice AI',
    solutions_omnichannel: 'Omnichannel',
    solutions_programmable_telephony: 'Telefonia programável',
  },
  landing: {
    hero_title: 'O contact center open-core honesto.',
    hero_subtitle:
      'Motor auditável sob Apache 2.0 + módulos Pro comerciais. É instalado na sua infraestrutura. Não oferecemos serviço hospedado. Sem tarifas por minuto, sem lock-in.',
    cta_developer: 'Obter licença gratuita de developer',
    cta_pricing: 'Ver preços',
    why_title: 'Por que Verbara?',
    why_subtitle:
      'Twilio, Genesys e Five9 cobram por minuto ou $115–249/agente/mês e ficam com seus dados. Vicidial é grátis mas a UX é de 2008. Verbara fecha essa lacuna.',
    why_b1_title: 'Auditável',
    why_b1_body:
      'Backend Apache 2.0, frontend Apache 2.0, SDK MIT. Sua equipe de segurança pode ler cada linha antes de comprar.',
    why_b2_title: 'Na sua infraestrutura',
    why_b2_body:
      'Rode tudo no seu data center ou na sua nuvem, com seu Asterisk e seus troncos. A Verbara não opera serviço hospedado: a instalação e os dados são seus, sem lock-in.',
    why_b3_title: 'Sem tarifas por minuto',
    why_b3_body:
      'Twilio cobra $0.014–0.045 por minuto de chamada e por mensagem. Verbara conecta direto ao seu PBX (Asterisk) — pague só sua telco.',
    stack_title: 'O stack open-core',
    stack_subtitle:
      'Quatro repositórios, um ecossistema. Cada um com a licença certa para seu papel.',
    stack_role_sdk:
      'Primitivas de telefonia (AMI / AGI / ARI / Live API / Sessions / Voice AI) — atrator de comunidade',
    stack_role_web: 'UI do operador (admin / agente / analítica / operações)',
    stack_role_platform: 'Backend de aplicação — motor completo de contact center',
    stack_role_pro:
      'Camadas comerciais (multi-tenant, analítica, cluster, licensing)',
  },
  home: {
    hero_eyebrow: 'MIT SDK · Apache Platform · 0 vulns',
    hero_h1_pre: 'O runtime de comunicações que você pode',
    hero_h1_accent: 'auditar, executar, possuir.',
    hero_sub: 'A Verbara é um software de contact center omnichannel, licenciado para que cada empresa o instale e opere em sua própria infraestrutura. Open-core: motor auditável e módulos comerciais, sem tarifas por minuto. Nativo no Asterisk: contact center, voice AI, omnichannel e mais sobre um único stack auditável, no seu data center ou na sua nuvem.',
    hero_cta_primary: 'Rode o stack →',
    hero_cta_secondary: 'Ver soluções →',
    hero_cta_dev_license: 'ou pegue uma licença developer — grátis, assinada, válida 30 dias →',
    hero_trust_packages: '27 pacotes SDK',
    hero_trust_tests: '2.893 testes unitários',
    hero_trust_vulns: '0 pacotes vulneráveis',
    hero_trust_oss: 'Open source no GitHub',
    hero_trust_signed: 'Imagens assinadas (cosign)',
    solutions_eyebrow: 'Soluções',
    solutions_h2: 'Quatro formas do mesmo runtime.',
    solutions_card_cc_eyebrow: 'Voz humana',
    solutions_card_cc_title: 'Contact Center',
    solutions_card_cc_sub: 'Operação omnichannel completa com IA nativa, dialer e agent assist.',
    solutions_card_cc_cta: 'Ver solução →',
    solutions_card_voiceai_eyebrow: 'Voz IA',
    solutions_card_voiceai_title: 'Voice AI',
    solutions_card_voiceai_sub: 'Voicebots e agentes IA inbound sobre seu Asterisk PBX.',
    solutions_card_voiceai_cta: 'Ver solução →',
    solutions_card_omnichannel_eyebrow: 'Mensageria',
    solutions_card_omnichannel_title: 'Omnichannel',
    solutions_card_omnichannel_sub: 'WhatsApp, SMS, email, web — onze canais em um inbox.',
    solutions_card_omnichannel_cta: 'Ver solução →',
    solutions_card_programmable_telephony_eyebrow: 'Telefonia',
    solutions_card_programmable_telephony_title: 'Telefonia programável',
    solutions_card_programmable_telephony_sub: 'API programável sobre Asterisk. Sem tarifas por minuto.',
    solutions_card_programmable_telephony_cta: 'Ver solução →',

    ap_eyebrow: 'O que você substitui',
    ap_h2_pre: 'Pare de alugar seu contact center.',
    ap_h2_accent: 'Comece a rodá-lo.',
    ap_sub: 'Verbara é construído onde os trade-offs dos incumbentes ficam inaceitáveis: código, soberania, custo total.',
    ap_col_verbara: 'Verbara',
    ap_col_genesys: 'Genesys / Five9',
    ap_col_asterisk: 'Asterisk + scripts',
    ap_col_vicidial: 'VICIdial / FreePBX',
    ap_row_source: 'Código disponível',
    ap_row_selfhost: 'Self-host',
    ap_row_modern_ui: 'UI de operação moderna',
    ap_row_ai: 'Pipeline IA nativo',
    ap_row_multitenant: 'Multi-tenant + clustering',
    ap_row_latam: 'LATAM padrão (ES/PT)',

    hiw_eyebrow: 'Como funciona',
    hiw_h2: 'Cinco componentes, um stack, cada camada auditável.',
    hiw_caption: 'SDK e Platform são open-source. Pro adiciona overlays empresariais licenciados. Web é a UI dos seus operadores.',
    hiw_box_asterisk: 'Asterisk PBX',
    hiw_box_asterisk_label: 'upstream',
    hiw_box_sdk: 'Verbara.Sdk',
    hiw_box_pro: 'Verbara.Sdk.Pro',
    hiw_box_platform: 'Verbara.Platform',
    hiw_box_web: 'Verbara.Platform.Web',

    cp_eyebrow: 'Leia o código',
    cp_h2_pre: 'Código real. Testes reais.',
    cp_h2_accent: 'Zero vaporware.',
    cp_filename: 'Program.cs',
    cp_caption: 'Usa Verbara.Sdk 2.1.0 — dotnet add package Verbara.Sdk →',
    cp_card_packages_value: '27',
    cp_card_packages_label: 'pacotes SDK',
    cp_card_tests_value: '2.893',
    cp_card_tests_label: 'testes unitários passando',
    cp_card_vulns_value: '0',
    cp_card_vulns_label: 'pacotes vulneráveis',
    cp_card_aot_value: '.NET 10 AOT',
    cp_card_aot_label: 'compilação nativa antecipada',

    pt_eyebrow: 'Preços',
    pt_h2: 'Grátis para avaliar. Licença self-host quando escalar.',
    pt_card_free_title: 'Grátis / Dev',
    pt_card_free_tagline: 'Tier 0 + Tier 0.5',
    pt_card_free_price: '$0',
    pt_card_free_cta: 'Ver licença OSS →',
    pt_card_self_title: 'Self-Serve',
    pt_card_self_tagline: 'Tier 1 uso próprio · Tier 2 para seus clientes',
    pt_card_self_price: 'a partir de $25.500/ano',
    pt_card_self_cta: 'Ver planos self-host →',
    pt_card_self_badge: 'Recomendado',
    pt_card_ent_title: 'Enterprise',
    pt_card_ent_tagline: 'Tier 5 white-label · planos de suporte',
    pt_card_ent_price: 'Sob consulta',
    pt_card_ent_cta: 'Falar com vendas →',

    faq_eyebrow: 'FAQ',
    faq_h2: 'Respostas diretas.',
    faq_q1: 'Preciso ter Asterisk instalado antes de adotar Verbara?',
    faq_a1: 'Sim. O Verbara é construído sobre o Asterisk PBX como seu substrato de telefonia — não o substituímos, modernizamos a UX do operador, o pipeline de IA e os overlays Pro ao redor dele. Se você não tem Asterisk, ele é implantado junto com o Verbara (setup único, bem documentado). Se você já roda Asterisk, o Verbara conecta ao seu dialplan e configuração existentes. Isso vale para qualquer use-case: contact center, voice AI, omnichannel ou telefonia programável.',
    faq_q2: 'Roda em Kubernetes?',
    faq_a2: 'Sim. A Platform é K8s-native — multi-tenant e multi-cluster a partir do Tier 2. Os Helm charts vêm no Verbara.Sdk.Pro. Também dá pra rodar em uma única VM com Docker Compose se sua escala ainda não justifica K8s — o stack é portátil, sem dependências ocultas de cloud.',
    faq_q3: 'O que acontece com meu deployment se eu parar de pagar Pro?',
    faq_a3: 'O motor OSS (SDK MIT + Platform Apache) continua rodando indefinidamente — sem kill switch, sem verificação cloud. Quando sua licença expira e passa a carência você perde as features Pro de valor agregado: dialer preditivo, agent assist, analytics, call analytics, CSAT, event store e tipificação avançada/IA. O que mantém o serviço de pé não é desligado: multi-tenant, routing, realtime e clustering continuam funcionando, assim como as conversas. Dados e audit logs continuam seus. Não podemos nem vamos desativar uma instalação que você parou de pagar; simplesmente paramos de enviar releases novos de Pro.',
    faq_q4: 'Tem SLA na edição OSS?',
    faq_a4: 'Não. A edição OSS (Tier 0) tem suporte community via GitHub issues e Discord público, com tempo de resposta best-effort. Os tiers comerciais self-host incluem suporte por e-mail (Tier 1) ou e-mail + Slack (Tier 2), com tempos de resposta-alvo, sem tempos acordados. Se você precisa de tempos de resposta acordados, existem os planos Suporte Business (horário comercial, primeira resposta a um incidente crítico em até 4 horas úteis) e Suporte Enterprise (24/7, primeira resposta a um incidente crítico em até 1 hora, contato técnico designado), sob consulta com vendas. A Verbara roda na sua infraestrutura, então nos comprometemos com tempos de resposta, nunca com disponibilidade.',
    faq_q5: 'LATAM (ES, PT) é cidadão de primeira ou tradução tardia?',
    faq_a5: 'Primeira classe. O locale padrão é es-419 (espanhol LATAM neutro) — verbara.io/ serve espanhol, a versão inglesa vive em /en-US/. Documentação, suporte e UI do produto são autorados em três locales (es-419, en-US, pt-BR) com paridade enforced em CI. Exemplos em preços, casos e nomes de tier se inclinam a contextos LATAM (BPOs, telcos). Verbara é construído por gente que pensa em espanhol.',
    faq_q6: 'Por onde começo de acordo com meu use-case?',
    faq_a6: 'Cada solução tem sua própria página com código, anti-positioning e FAQ específicos: contact-center para BPO/telco, voice-ai para voicebots inbound, omnichannel para WhatsApp/SMS/email, programmable-telephony para telefonia programável embarcada. Gere uma licença Pro Developer (Tier 0.5, gratuita, 30 dias) que desbloqueia as features Pro para uso interno, com até 5 agentes licenciados — avalie o use-case que se encaixa sem compromisso.',
    faq_q7: 'Como verifico que a imagem que eu faço deploy é a real?',
    faq_a7: 'Cada imagem do Verbara Platform (api, realtime, renderer, mail, web) é assinada com cosign e ancorada por digest de manifest-list — o mesmo valor que o cosign assina. Você verifica qualquer imagem com a chave pública que publicamos em verbara.io/keys/cosign.pub: `cosign verify --key https://verbara.io/keys/cosign.pub --insecure-ignore-tlog ghcr.io/verbara/platform/api:vX.Y.Z`. O chart Helm ancora por digest as imagens api e realtime, e traz uma política Kyverno que verifica a assinatura cosign na admissão do pod: é opcional (exige Kyverno ≥ 1.11 no seu cluster) e vem desativada por padrão. As licenças anuais de Tier 2 e Tier 5 (.lic) levam o que você tem direito de usar — tier, funcionalidades, agentes licenciados e vencimento —, não uma lista de digests de imagem. Um cron diário re-verifica os digests publicados contra o registry e nos alerta se algum sofrer mutação.',

    final_h2_pre: 'Pare de alugar seu stack de comunicações.',
    final_h2_accent: 'Comece a rodá-lo.',
    final_sub: 'Licença developer 30 dias, assinada, grátis. Sem cartão de crédito.',
    final_cta: 'Pegue uma licença developer →',
  },
  pricing: {
    title: 'Preços',
    subtitle:
      'Software open-core honesto — pague pelo motor, nunca pela UI ou pelo backend base.',
    cta_developer: 'Obter licença gratuita de developer',
    cta_buy: 'Comprar (em breve)',
    cta_sales: 'Falar com vendas',
    cta_community: 'Ver no GitHub',
    popular_badge: 'Mais popular',
    evaluators_badge: 'Para avaliadores',
    tier_0_name: 'Community',
    tier_0_price: 'Grátis',
    tier_0_tagline: 'Self-host open source. Sem chave Pro.',
    tier_0_f1: 'Verbara Sdk (MIT) — SDK base completo',
    tier_0_f2: 'Self-host do Platform + Web (Apache 2.0)',
    tier_0_f3: 'Sem funcionalidades Pro',
    tier_0_f4: 'Suporte da comunidade (issues do GitHub)',
    tier_05_name: 'Pro Developer',
    tier_05_price: 'Grátis',
    tier_05_tagline: 'Funcionalidades Pro para uso interno e avaliação. Autoemitida.',
    tier_05_f1: 'Todas as funcionalidades Pro desbloqueadas',
    tier_05_f2: '≤5 agentes · ≤1 nó',
    tier_05_f3: '30 dias renováveis grátis',
    tier_05_f4: 'Nunca bloqueia por número de agentes',
    tier_1_name: 'Pro Self-Host Startup',
    tier_1_price: '$5.000 / ano',
    tier_1_tagline: 'Conjunto restrito de funcionalidades. Para sua própria operação, não para atender clientes de terceiros.',
    tier_1_f1: 'Cluster, Dialer, EventStore, Routing, Realtime',
    tier_1_f2: 'Single-tenant apenas',
    tier_1_f3: '≤25 agentes licenciados · 1 cluster',
    tier_1_f4: 'Suporte por e-mail · resposta-alvo 48h',
    tier_2_name: 'Pro Self-Host Business',
    tier_2_price: 'a partir de $25.500 / ano · 50 agentes licenciados',
    tier_2_tagline: 'Todas as funcionalidades Pro. Multi-tenant. Multi-cluster.',
    tier_2_f1: 'Todas as funcionalidades Pro (incl. AgentAssist, CallAnalytics)',
    tier_2_f2: 'Isolamento multi-tenant',
    tier_2_f3: '≤500 agentes licenciados por implantação · multi-cluster',
    tier_2_f4: 'E-mail + Slack · resposta-alvo 24h',
    support_business_name: 'Suporte Business',
    support_business_price: 'Sob consulta',
    support_business_tagline: 'Suporte em horário comercial para sua instalação self-host.',
    support_business_f1: 'Suporte em horário comercial',
    support_business_f2: 'Primeira resposta a um incidente crítico em até 4 horas úteis',
    support_business_f3: 'Nos comprometemos com tempos de resposta, nunca com disponibilidade',
    support_business_f4: 'Sua instalação roda na sua infraestrutura',
    support_enterprise_name: 'Suporte Enterprise',
    support_enterprise_price: 'Sob consulta',
    support_enterprise_tagline: 'Suporte 24/7 com um contato técnico designado.',
    support_enterprise_f1: 'Suporte 24/7',
    support_enterprise_f2: 'Primeira resposta a um incidente crítico em até 1 hora',
    support_enterprise_f3: 'Contato técnico designado',
    support_enterprise_f4: 'Nos comprometemos com tempos de resposta, nunca com disponibilidade',
    tier_5_name: 'White-label / OEM',
    tier_5_price: 'faixas do Tier 2 ×1,6 · mínimo $60.000 / ano',
    tier_5_tagline: 'Self-host. Remoção de marca. Sem rev share.',
    tier_5_f1: 'Todas as funcionalidades do Tier 2 +',
    tier_5_f2: 'Theming personalizado + remoção de marca',
    tier_5_f3: 'Acordo de revenda',
    tier_5_f4: 'Suporte dedicado para parceiros',
    hero_h1: 'Escolha o tier que combina com como você opera.',
    hero_sub: 'Grátis para avaliar. Self-host com licença quando shipar. Planos de suporte quando precisar de tempos de resposta acordados.',

    group_free_label: 'Grátis · avaliadores · usuários OSS',
    group_self_label: 'Self-host · pagamento anual',
    group_support_label: 'Planos de suporte · sob consulta',

    matrix_eyebrow: 'Comparar features',
    matrix_h2: 'Cada feature, cada tier — sem asteriscos.',

    matrix_feat_oss_source: 'SDK + Platform open-source',
    matrix_feat_pro_features: 'Features Pro',
    matrix_feat_multitenant: 'Multi-tenant',
    matrix_feat_clustering: 'Clustering / multi-cluster',
    matrix_feat_support: 'Suporte',
    matrix_feat_max_agents: 'Agentes licenciados máx.',
    matrix_feat_audit_retention: 'Retenção de audit log',
    matrix_feat_whitelabel: 'White-label / OEM',
    matrix_feat_supply_chain: 'Verificação de supply-chain',

    matrix_support_community: 'community',
    matrix_support_dedicated: 'dedicado',

    faq_q1: 'Posso subir ou descer de tier?',
    faq_a1: 'Subir, a qualquer momento; descer, na renovação. As features se ajustam à mudança de tier e dados e configuração persistem. No self-host, passar para a faixa seguinte de agentes licenciados nunca bloqueia a operação: faturamos a diferença prorrateada até a renovação, reemitimos a licença e não cobramos retroativo; descer de faixa vale só na renovação.',
    faq_q2: 'Tem desconto anual?',
    faq_a2: 'Tiers self-host (1, 2) são faturados anualmente e antecipado, com mínimo de 12 meses e de 50 agentes licenciados declarados — não tem versão mensal. Tier 5 (white-label/OEM) também é anual: as faixas do Tier 2 ×1,6.',
    faq_q3: 'Oferecem desconto acadêmico ou non-profit?',
    faq_a3: 'Sim. Organizações non-profit registradas e universidades credenciadas têm 50% de desconto sobre a faixa base do tier — no Tier 2, os primeiros 25 agentes licenciados; faixas acima vão a preço de lista. Não vale para o Tier 5 nem para o pacote de implementação. Envie comprovante da licença + documentação da organização para licensing@verbara.io.',
    best_for_label: 'Melhor para',
    best_for_t0: 'Voice AI · Telefonia programável · CC (≤5 agentes avaliação)',
    best_for_t0_5: 'Qualquer use-case em avaliação de 30 dias',
    best_for_t1: 'Sua própria operação',
    best_for_t2: 'CC multi-tenant · Omnichannel · Voice AI produtivo',
    best_for_support_business: 'Equipes que operam sua instalação em horário comercial',
    best_for_support_enterprise: 'Operação 24/7 · CC enterprise',
    best_for_t5: 'Telefonia programável white-label · Revendedores verticais',
    subtitle_2: 'Qualquer tier serve qualquer use-case — a diferença é escala, multi-tenant e suporte.',
  },
  usecases: {
    index_eyebrow: 'Soluções',
    index_h1_pre: 'Um runtime,',
    index_h1_accent: 'quatro formas.',
    index_sub: 'O mesmo motor open-core serve quatro use-cases distintos. Escolha o que combina com como você opera.',

    cc_index_eyebrow: 'Voz humana',
    cc_index_title: 'Contact Center',
    cc_index_sub: 'Operação omnichannel completa com IA nativa, dialer preditivo e agent assist em tempo real.',
    cc_index_cap1: 'Multi-tenant + clustering',
    cc_index_cap2: 'Speech analytics pós-chamada (em breve)',
    cc_index_cap3: 'Wallboard + SLA tracking',
    cc_index_cta: 'Ver solução →',

    voiceai_index_eyebrow: 'Voz IA',
    voiceai_index_title: 'Voice AI',
    voiceai_index_sub: 'Voicebots e agentes IA inbound sobre seu Asterisk PBX. Sem SIP gymnastics.',
    voiceai_index_cap1: '6 STT · 6 TTS · OpenAI Realtime bridge',
    voiceai_index_cap2: 'Smart Turn detection + barge-in',
    voiceai_index_cap3: 'Self-host na sua infraestrutura',
    voiceai_index_cta: 'Ver solução →',

    omnichannel_index_eyebrow: 'Mensageria',
    omnichannel_index_title: 'Omnichannel',
    omnichannel_index_sub: 'Onze canais em um único inbox. WhatsApp Meta direto, sem intermediários.',
    omnichannel_index_cap1: '11 conectores · WhatsApp 24h window',
    omnichannel_index_cap2: 'Flows DAG com nós LLM',
    omnichannel_index_cap3: 'Multi-tenant white-label',
    omnichannel_index_cta: 'Ver solução →',

    programmable_telephony_index_eyebrow: 'Telefonia',
    programmable_telephony_index_title: 'Telefonia programável',
    programmable_telephony_index_sub: 'AMI · AGI · ARI · Live API. Telefonia como biblioteca, não como serviço alugado.',
    programmable_telephony_index_cap1: 'Sem tarifas por minuto',
    programmable_telephony_index_cap2: 'Federação multi-servidor',
    programmable_telephony_index_cap3: 'Activities state-machines',
    programmable_telephony_index_cta: 'Ver solução →',

    cc_hero_eyebrow: 'Solução · Contact Center',
    cc_hero_h1_pre: 'O contact center que sua equipe de segurança',
    cc_hero_h1_accent: 'consegue ler.',
    cc_hero_sub: 'Para BPO ops leads, telco product owners e MSP/integradores rodando tráfego real. Open-core ponta-a-ponta, sem tarifas por minuto, multi-tenant nativo e softphone WebRTC no navegador.',
    cc_hero_cta_primary: 'Licença developer →',
    cc_hero_cta_secondary: 'Ver pricing CC',
    cc_ap_eyebrow: 'O que você substitui',
    cc_ap_h2: 'Pare de alugar seu contact center.',
    cc_ap_sub: 'Quatro categorias de incumbentes — onde o Verbara fecha cada gap.',
    cc_ap_col_verbara: 'Verbara',
    cc_ap_col_a: 'Genesys / Five9',
    cc_ap_col_b: 'Asterisk + scripts',
    cc_ap_col_c: 'VICIdial / FreePBX',
    cc_ap_row_1: 'Código disponível',
    cc_ap_row_2: 'Self-host',
    cc_ap_row_3: 'UI moderna',
    cc_ap_row_4: 'Pipeline AI nativo',
    cc_ap_row_5: 'Multi-tenant + clustering',
    cc_ap_row_6: 'Speech analytics (em breve)',
    cc_ap_row_7: 'LATAM por padrão (ES/PT)',
    cc_ap_row_8: 'Softphone WebRTC no navegador',
    cc_ap_row_9: 'Config de troncos/DID pela UI',
    cc_cp_eyebrow: 'Leia o código',
    cc_cp_h2: 'Operação CC em código real.',
    cc_cp_filename: 'CallCenterHost.cs',
    cc_cp_caption: 'Verbara.Platform — bootstrap do API CC com multi-tenant + features Pro →',
    cc_faq_eyebrow: 'FAQ · Contact Center',
    cc_faq_h2: 'Perguntas de operadores.',
    cc_faq_q1: 'Quantos agentes suporta, e como são contados?',
    cc_faq_a1: 'Contamos agentes licenciados, não conexões: cada identidade de agente habilitada de cada cliente, conecte-se ou não, e qualquer um que atenda; a implantação paga o dia do mês com mais contando ao mesmo tempo, somando todos os seus clientes. Tier 1 self-host limita a 25; Tier 2 chega a 500 por implantação com multi-cluster, e além disso só por contrato após um teste de carga. O limite é de licença, não técnico — o motor escala horizontalmente com clustering Pro.',
    cc_faq_q2: 'Multi-tenant para BPOs?',
    cc_faq_a2: 'Sim, a partir do Tier 2 self-host. Isolamento estrito por tenant, roteamento por skill por tenant, impersonation cross-tenant para administração. Cada cliente do BPO vê apenas seus dados e seus agentes.',
    cc_faq_q3: 'Compatibilidade com meu PBX existente?',
    cc_faq_a3: 'Se seu PBX é Asterisk (qualquer versão 16+), o Verbara conecta no seu dialplan via AMI/ARI. Se seu PBX é Cisco/Avaya, você precisa de um gateway SIP para o Asterisk; os mais comuns estão documentados.',
    cc_faq_q4: 'Meus agentes precisam de telefone físico ou softphone instalado?',
    cc_faq_a4: 'Não. O Verbara traz um softphone WebRTC dentro do workspace do agente: eles atendem e fazem chamadas direto do navegador, sem telefone de mesa e sem software de softphone para instalar e manter. O agente abre a URL, registra o ramal e já está em linha — ideal para times remotos e BPOs que não querem administrar hardware nem perfis de softphone por posição.',
    cc_faq_q5: 'Preciso editar o dialplan do Asterisk para conectar troncos e números?',
    cc_faq_a5: 'Não. Os troncos SIP e os DIDs são configurados pela UI de administração com um assistente guiado, incluindo um teste de conectividade que valida o registro do tronco antes de colocar tráfego em produção. Sem editar arquivos de dialplan na mão nem reiniciar o Asterisk a cada mudança. Se você prefere dialplan cru, ele continua sendo o seu Asterisk — mas a maior parte da operação diária já não precisa dele.',
    cc_faq_q6: 'O que acontece se um agente perde a internet ou fecha a aba no meio do turno?',
    cc_faq_a6: 'O Verbara detecta. Um heartbeat de liveness identifica o agente desconectado ou "zombie" e reage: o trabalho digital órfão (chats, WhatsApp, e-mail) é re-enfileirado automaticamente para a frente da fila para o próximo agente vivo, e se uma chamada de voz cai com o cliente ainda na linha, o cliente recebe um callback prioritário para o próximo agente disponível da fila de origem. Além disso, você define limites de capacidade concorrente por canal mais um MaxTotal entre canais assíncronos, com default por tenant e override por agente — para que ninguém fique sobre-alocado.',
    cc_pp_eyebrow: 'Pricing CC',
    cc_pp_h2: 'Qual tier você precisa?',
    cc_pp_body: 'Tier 1 ($5k/ano) para sua própria operação: single-tenant, ≤25 agentes licenciados. Tier 2 (a partir de $25.500/ano · 50 agentes licenciados) para atender seus clientes: multi-tenant + multi-cluster. Suporte Enterprise se sua operação precisa de resposta 24/7.',
    cc_pp_cta: 'Ver pricing completo →',
    cc_final_h2_pre: 'O CC',
    cc_final_h2_accent: 'que você pode auditar.',
    cc_final_sub: 'Licença developer 30 dias, assinada, gratuita. Avalie todo Pro sem compromisso.',

    voiceai_hero_eyebrow: 'Solução · Voice AI',
    voiceai_hero_h1_pre: 'Voicebots inbound',
    voiceai_hero_h1_accent: 'no seu PBX.',
    voiceai_hero_sub: 'STT, TTS e turn-taking nativos sobre Asterisk. Sem SIP gymnastics, sem per-minute, sem lock-in no provedor de voz.',
    voiceai_hero_cta_primary: 'Licença developer →',
    voiceai_hero_cta_secondary: 'Ver código',
    voiceai_ap_eyebrow: 'O que você substitui',
    voiceai_ap_h2: 'Voicebots sem alugar a voz.',
    voiceai_ap_sub: 'As plataformas de voicebot na nuvem cobram por minuto e te lockam num único stack de provedor. Verbara faz o oposto.',
    voiceai_ap_col_verbara: 'Verbara',
    voiceai_ap_col_a: 'Vapi',
    voiceai_ap_col_b: 'Bland.ai · Retell',
    voiceai_ap_col_c: 'Pipecat (OSS)',
    voiceai_ap_closed_cloud: '✗ serviço fechado na nuvem',
    voiceai_ap_row_1: 'Open-core',
    voiceai_ap_row_2: 'Self-host completo',
    voiceai_ap_row_3: 'Asterisk-native (sem SIP gymnastics)',
    voiceai_ap_row_4: 'Multi-tenant',
    voiceai_ap_row_5: '6 STT + 6 TTS swappables',
    voiceai_ap_row_6: 'OpenAI Realtime bridge',
    voiceai_ap_row_7: 'Smart Turn + barge-in',
    voiceai_cp_eyebrow: 'Leia o código',
    voiceai_cp_h2: 'Um voicebot em 30 linhas.',
    voiceai_cp_filename: 'VoiceAgent.cs',
    voiceai_cp_caption: 'Verbara.Sdk.VoiceAI — agente Deepgram + ElevenLabs respondendo chamada Asterisk →',
    voiceai_faq_eyebrow: 'FAQ · Voice AI',
    voiceai_faq_h2: 'Perguntas de builders.',
    voiceai_faq_q1: 'Quais provedores de STT/TTS suporta?',
    voiceai_faq_a1: 'STT: Deepgram, Google, Whisper, Azure, Cartesia, AssemblyAI, Speechmatics. TTS: ElevenLabs Flash 2.5, Deepgram Aura 2, LMNT, Azure, Cartesia, Speechmatics. Mais bridge direto para a OpenAI Realtime API. Swappables via configuração, sem recompilação.',
    voiceai_faq_q2: 'Qual a latência end-to-end?',
    voiceai_faq_a2: 'Com Smart Turn detection + Deepgram Nova + ElevenLabs Flash 2.5 + barge-in: ~600ms p95 do fim-de-frase humano até o primeiro phoneme TTS, medido em infra própria com VU 100. Latência exata depende da sua infra e do LLM upstream.',
    voiceai_faq_q3: 'Preciso de telefonia própria?',
    voiceai_faq_a3: 'Sim. Você precisa de um PBX Asterisk para o SDK receber áudio (seu, do cliente, ou implantado junto com Verbara) e de seus próprios troncos SIP. A Verbara não oferece telefonia gerenciada: o Asterisk e os troncos sempre vêm da sua operação.',
    voiceai_faq_q4: 'Como escalo para agentes humanos quando o voicebot transfere?',
    voiceai_faq_a4: 'O voicebot roda sobre o mesmo runtime do contact center, então um escalonamento para humano cai em um agente real usando o softphone WebRTC no navegador — sem telefone de mesa, sem instalação. E se esse agente perde a conexão no meio da chamada transferida, o liveness de presença detecta e dispara um callback prioritário ao cliente para o próximo agente vivo. A voz IA e a humana compartilham a mesma fila; não são dois produtos colados com fita.',
    voiceai_pp_eyebrow: 'Pricing Voice AI',
    voiceai_pp_h2: 'Por onde você começa?',
    voiceai_pp_body: 'Tier 0 community gratuito para avaliação com SDK MIT direto. Tier 0.5 (Pro Developer, grátis 30 dias) para toda feature Pro. Tier 1+ quando shippa para produção single-tenant.',
    voiceai_pp_cta: 'Ver pricing completo →',
    voiceai_final_h2_pre: 'Voicebots',
    voiceai_final_h2_accent: 'sem aluguel.',
    voiceai_final_sub: 'Licença developer 30 dias, assinada, gratuita. SDK MIT — leia inteiro antes de adotar.',

    omnichannel_hero_eyebrow: 'Solução · Omnichannel',
    omnichannel_hero_h1_pre: 'Onze canais,',
    omnichannel_hero_h1_accent: 'um inbox.',
    omnichannel_hero_sub: 'WhatsApp Meta direto (sem BSP intermediário), SMS, email, WebChat, Telegram, IG, Messenger e mais. Multi-tenant, com Flows DAG e nós LLM.',
    omnichannel_hero_cta_primary: 'Licença developer →',
    omnichannel_hero_cta_secondary: 'Ver código',
    omnichannel_ap_eyebrow: 'O que você substitui',
    omnichannel_ap_h2: 'Onze canais sem per-message.',
    omnichannel_ap_sub: 'As plataformas de mensageria na nuvem cobram por mensagem + por provedor + por canal. Verbara as unifica.',
    omnichannel_ap_col_verbara: 'Verbara',
    omnichannel_ap_col_a: 'Twilio Conv.',
    omnichannel_ap_col_b: 'Sinch · MessageBird',
    omnichannel_ap_col_c: 'Chatwoot (OSS)',
    omnichannel_ap_row_1: 'Open-core',
    omnichannel_ap_row_2: 'Self-host',
    omnichannel_ap_row_3: '11 conectores out-of-box',
    omnichannel_ap_row_4: 'WhatsApp Meta direto',
    omnichannel_ap_row_5: 'Flows DAG com nós LLM',
    omnichannel_ap_row_6: 'Multi-tenant white-label',
    omnichannel_ap_row_7: 'Voz nativa integrada',
    omnichannel_cp_eyebrow: 'Leia o código',
    omnichannel_cp_h2: 'Uma única fila para tudo.',
    omnichannel_cp_filename: 'OmnichannelRouter.cs',
    omnichannel_cp_caption: 'Verbara.Platform — WhatsApp + SMS + WebChat em um Flow DAG com 1 nó LLM →',
    omnichannel_faq_eyebrow: 'FAQ · Omnichannel',
    omnichannel_faq_h2: 'Perguntas de mensageria.',
    omnichannel_faq_q1: 'WhatsApp Business API direto ou via BSP?',
    omnichannel_faq_a1: 'Direto ao Meta. O Verbara implementa o WhatsApp Business Cloud API com HMAC verification e gerenciamento da janela de 24h. Você obtém sua própria Business Account, sem BSP entre você e o Meta. Templates aprovados são gerenciados via Flows.',
    omnichannel_faq_q2: 'Suporta SMS bulk com provedores regionais?',
    omnichannel_faq_a2: 'Sim. O conector SMS é provider-agnostic com um provider Twilio incluído por padrão, mais cálculo de segmentos. Para LATAM, provedores regionais (Infobip, Movile, etc.) conectam implementando um IProvider — algumas horas de trabalho.',
    omnichannel_faq_q3: 'Como são roteadas conversas cross-canal?',
    omnichannel_faq_a3: 'O módulo Conversations correlaciona por contato: se um cliente escreve pelo WhatsApp e depois por e-mail, ambos os hits chegam na mesma conversa com timeline unificada. O roteamento é por skill/queue/team, não por canal — o operador vê todo o histórico.',
    omnichannel_faq_q4: 'Quantas conversas simultâneas um agente consegue atender?',
    omnichannel_faq_a4: 'Você decide. A capacidade concorrente é configurável por canal (chat, e-mail, SMS, voz) mais um MaxTotal entre canais assíncronos, com default por tenant e override por agente — um sênior pode levar mais chats que um júnior sem mexer em mais ninguém. E se um agente desconecta, o trabalho digital em andamento dele é re-enfileirado para a frente da fila para o próximo agente vivo, então a carga não fica presa numa aba morta.',
    omnichannel_pp_eyebrow: 'Pricing Omnichannel',
    omnichannel_pp_h2: 'Qual tier você precisa?',
    omnichannel_pp_body: 'Tier 0 community para avaliação self-host. Tier 2 (a partir de $25.500/ano · 50 agentes licenciados) para operar seu próprio serviço multi-tenant. Planos de suporte com tempos de resposta acordados, sob consulta.',
    omnichannel_pp_cta: 'Ver pricing completo →',
    omnichannel_final_h2_pre: 'Onze canais,',
    omnichannel_final_h2_accent: 'sem per-message.',
    omnichannel_final_sub: 'Licença developer 30 dias, assinada, gratuita. WhatsApp Meta direto, sem intermediários.',

    programmable_telephony_hero_eyebrow: 'Solução · Telefonia programável',
    programmable_telephony_hero_h1_pre: 'Telefonia como biblioteca,',
    programmable_telephony_hero_h1_accent: 'não como aluguel.',
    programmable_telephony_hero_sub: 'AMI · AGI · ARI · Live API · Activities. SDK MIT com federação multi-servidor, sem tarifas por minuto. Seu Asterisk, sua telco, seu código.',
    programmable_telephony_hero_cta_primary: 'dotnet add package Verbara.Sdk',
    programmable_telephony_hero_cta_secondary: 'Ver código',
    programmable_telephony_ap_eyebrow: 'O que você substitui',
    programmable_telephony_ap_h2: 'Telefonia programável sem per-minute.',
    programmable_telephony_ap_sub: 'As plataformas de telefonia na nuvem cobram $0.014–0.045 por minuto e te prendem no SIP delas. Verbara conecta direto à sua telco.',
    programmable_telephony_ap_col_verbara: 'Verbara',
    programmable_telephony_ap_col_a: 'Twilio',
    programmable_telephony_ap_col_b: 'Vonage · Plivo',
    programmable_telephony_ap_col_c: 'Jambonz (OSS)',
    programmable_telephony_ap_row_1: 'Open-core MIT',
    programmable_telephony_ap_row_2: 'Sem tarifas por minuto',
    programmable_telephony_ap_row_3: 'Asterisk-native',
    programmable_telephony_ap_row_4: 'Federação multi-servidor',
    programmable_telephony_ap_row_5: 'Activities state-machines',
    programmable_telephony_ap_row_6: 'Barge-in + turn-taking',
    programmable_telephony_ap_row_7: 'Multi-tenant licensing',
    programmable_telephony_cp_eyebrow: 'Leia o código',
    programmable_telephony_cp_h2: 'Outbound call + bridge + record.',
    programmable_telephony_cp_filename: 'OutboundCallExample.cs',
    programmable_telephony_cp_caption: 'Verbara.Sdk.Ari — faz chamada outbound, bridge entre dois canais, grava o resultado →',
    programmable_telephony_faq_eyebrow: 'FAQ · Telefonia programável',
    programmable_telephony_faq_h2: 'Perguntas de telefonia.',
    programmable_telephony_faq_q1: 'Preciso operar meu próprio Asterisk?',
    programmable_telephony_faq_a1: 'Sim. Verbara é uma biblioteca sobre o Asterisk; você opera o PBX (seu, on-prem ou em nuvem) e conecta o SDK via AMI/ARI. A Verbara não oferece telefonia gerenciada: o Asterisk e os troncos sempre vêm de você.',
    programmable_telephony_faq_q2: 'Quais codecs suporta?',
    programmable_telephony_faq_a2: 'O SDK passa o áudio que o Asterisk entrega — suporta os codecs que seu Asterisk suportar (G.711, G.722, Opus, PCM, etc.). O pipeline VoiceAI faz resampling interno entre formatos quando o LLM/TTS precisa de 16kHz PCM.',
    programmable_telephony_faq_q3: 'Federação multi-servidor de qual escala?',
    programmable_telephony_faq_a3: 'VerbaraServerPool suporta servidores Asterisk arbitrários com failover e roteamento por canal/tenant. Validamos pools de até 8 nós na validação de produção R5.5; além disso depende da sua infra de PBX.',
    programmable_telephony_faq_q4: 'Como embarco voz para humanos, não só APIs?',
    programmable_telephony_faq_a4: 'Além de AMI/AGI/ARI/Live API para sua telefonia programável, a Platform inclui um softphone WebRTC dentro do workspace completo do agente — um posto de operador no navegador, não só áudio WebRTC solto. Os agentes atendem e fazem chamadas sem telefone de mesa e sem softphone para instalar. E você conecta seus troncos SIP e DIDs pela UI com um assistente guiado e teste de conectividade, sem dialplan editado na mão. As primitivas cruas continuam ali quando você quiser construir; o posto humano vem pronto quando você precisa.',
    programmable_telephony_pp_eyebrow: 'Pricing · Telefonia programável',
    programmable_telephony_pp_h2: 'O que você precisa licenciar?',
    programmable_telephony_pp_body: 'Tier 0 community gratuito com SDK MIT direto (primitivas de telefonia community incluídas). Tier 1 desbloqueia um conjunto restrito de features Pro, só para uso interno: clustering, dialer, event store, roteamento, realtime, tipificação avançada com IA e pesquisas CSAT — sem multi-tenant nem agent assist. Para atender clientes próprios na sua instalação, Tier 2. Tier 5 white-label para revendedores.',
    programmable_telephony_pp_cta: 'Ver pricing completo →',
    programmable_telephony_final_h2_pre: 'Telefonia',
    programmable_telephony_final_h2_accent: 'que você de fato possui.',
    programmable_telephony_final_sub: 'Licença developer 30 dias, assinada, gratuita. SDK MIT — a base é sua para sempre.',
  },
  developer_license: {
    title: 'Licença gratuita de Pro Developer',
    subtitle:
      'Avalie todas as funcionalidades do Verbara Pro sem contato com vendas. Renovação gratuita a cada 30 dias.',
    coming_soon_title: 'Autoatendimento em breve',
    coming_soon_body:
      'O portal de autoemissão Tier 0.5 entra no ar com nosso lançamento público. Enquanto isso, escreva para licensing@verbara.io para receber uma licença de developer emitida manualmente — geralmente respondemos em menos de 24 horas.',
    contact_label: 'Contato licensing@verbara.io',
    form_email_label: 'Endereço de e-mail',
    form_email_placeholder: 'voce@empresa.com',
    form_fullName_label: 'Nome completo',
    form_fullName_placeholder: 'Alice Silva',
    form_company_label: 'Empresa (opcional)',
    form_company_placeholder: 'Acme Corp',
    form_useCase_label: 'Caso de uso (opcional)',
    form_useCase_placeholder: 'Descreva brevemente como planeja avaliar o Verbara Pro',
    form_eula_label: 'Aceito o EULA e a Política de Privacidade',
    form_submit: 'Solicitar licença gratuita',
    state_submitting: 'Enviando…',
    state_success_title: 'Solicitação recebida',
    state_success_body_html:
      'Verifique <strong>{email}</strong> nos próximos 5 minutos para receber sua licença. Para renovar, preencha este mesmo formulário a qualquer momento.',
    error_email_invalid: 'Insira um endereço de e-mail válido',
    error_fullName_required: 'Nome completo é obrigatório',
    error_eula_required: 'Você deve aceitar o EULA e a Política de Privacidade',
    error_captcha_required: 'Por favor complete a verificação captcha',
    error_rate_limited:
      'Você já solicitou uma licença recentemente. Tente novamente mais tarde.',
    error_service_unavailable:
      'O serviço de emissão não está disponível no momento. Tente novamente em alguns minutos ou escreva para licensing@verbara.io.',
    error_generic:
      'Algo deu errado. Tente novamente ou escreva para licensing@verbara.io.',
    what_you_get_title: 'O que está incluído',
    what_you_get_agents: 'Até 5 agentes licenciados',
    what_you_get_node: '1 nó de cluster',
    what_you_get_duration: 'Licença de 30 dias, renovação gratuita',
    what_you_get_features:
      'Todas as funcionalidades Pro (multi-tenant, analytics, dialer, AgentAssist, CallAnalytics)',
    what_you_get_mode: 'Se vencer, seu aplicativo continua rodando: após um período de carência, funcionalidades Pro como o dialer, a analítica e o agent assist são desligadas até você renovar',
  },
  legal_eula: {
    title: 'Contrato de licença de usuário final (EULA)',
    body: 'O EULA completo do Verbara Pro está sendo preparado por nossos advogados. O arquivo LICENSE atual do repositório Verbara.Sdk.Pro (isenção de garantia, limite de responsabilidade, restrições, lei aplicável: República da Colômbia) rege o uso até que o EULA formal seja publicado. Para consultas de licenciamento, escreva para licensing@verbara.io.',
  },
  legal_privacy: {
    title: 'Política de Privacidade',
    body: 'Nossa Política de Privacidade está sendo preparada por nossos advogados. Para consultas sobre proteção de dados, escreva para legal@verbara.io. Este site usa Cloudflare Web Analytics (sem cookies, sem rastreamento de impressão digital, totalmente anônimo).',
  },
  legal_terms: {
    title: 'Termos de Serviço',
    body: 'Os Termos de Serviço da marca Verbara e do site verbara.io estão sendo preparados. Para consultas comerciais, escreva para licensing@verbara.io.',
  },
};

export const messages: Record<Locale, Messages> = {
  'es-419': es_419,
  'en-US': en_US,
  'pt-BR': pt_BR,
};

// Alias for use in scripts
export const MESSAGES = messages;

/**
 * Get the messages bundle for a locale, falling back to the default.
 */
export function getMessages(locale: string | undefined): Messages {
  if (locale && (LOCALES as readonly string[]).includes(locale)) {
    return messages[locale as Locale];
  }
  return messages[DEFAULT_LOCALE];
}
