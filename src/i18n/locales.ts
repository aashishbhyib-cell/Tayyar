export const locales = { "hi-Latn": "Hinglish", hi: "हिंदी", pa: "ਪੰਜਾਬੀ", en: "English" } as const;
export type Locale = keyof typeof locales;
export const isLocale = (v?: string): v is Locale => !!v && v in locales;
