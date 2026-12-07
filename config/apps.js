// Configuration du site « Livreurs ». Pour changer un lien de store ou un texte, c'est ici.
module.exports = {
  langs: {
    fr: {
        prefix: "",
        dir: "ltr",
        loc: "fr_DZ",
        label: "FR"
    },
    ar: {
        prefix: "/ar",
        dir: "rtl",
        loc: "ar_DZ",
        label: "عربي"
    },
    en: {
        prefix: "/en",
        dir: "ltr",
        loc: "en_US",
        label: "EN"
    }
},
  ui: {
    android: {
        fr: "Pour Android",
        ar: "لأندرويد",
        en: "For Android"
    },
    ios: {
        fr: "Pour iOS",
        ar: "لنظام iOS",
        en: "For iOS"
    },
    share: {
        fr: "Partager",
        ar: "مشاركة",
        en: "Share"
    },
    copied: {
        fr: "Lien copié",
        ar: "تم نسخ الرابط",
        en: "Link copied"
    },
    site: {
        fr: "Site Wassla",
        ar: "موقع وصلة",
        en: "Wassla website"
    },
    lang: {
        fr: "Langue",
        ar: "اللغة",
        en: "Language"
    }
},
  app: {
    key: "driver",
    base: "",
    name: "Wassla Driver",
    android: "https://play.google.com/store/apps/details?id=com.wasslacourier.app",
    ios: "https://apps.apple.com/jo/app/wassla-driver/id6661018503",
    title: {
        fr: "Téléchargez l’app livreur :",
        ar: "حمّل تطبيق الموصّل:",
        en: "Download the courier app:"
    },
    seoTitle: {
        fr: "Wassla Driver – Application livreur à télécharger (Android, iOS)",
        ar: "وصلة درايفر – حمّل تطبيق الموصّل (أندرويد، iOS)",
        en: "Wassla Driver – Download the courier app (Android, iOS)"
    },
    seoDesc: {
        fr: "Devenez livreur Wassla : téléchargez l’app Wassla Driver, choisissez vos horaires et recevez des commandes près de vous.",
        ar: "كن موصّلاً مع وصلة: حمّل تطبيق Wassla Driver، اختر أوقات عملك واستقبل طلبات قريبة منك.",
        en: "Become a Wassla courier: download the Wassla Driver app, pick your hours and get orders near you."
    },
    category: "BusinessApplication",
    os: "Android, iOS"
}
};
