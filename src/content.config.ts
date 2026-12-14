import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localized = z.object({ da: z.string(), en: z.string() });

/**
 * One YAML file per app in src/content/apps/.
 * Files starting with an underscore are ignored (see _template.yaml).
 */
const apps = defineCollection({
  loader: glob({ pattern: ['**/*.yaml', '!**/_*.yaml'], base: './src/content/apps' }),
  schema: z.object({
    name: z.string(),
    developer: z.string(),
    category: z.enum(['bank', 'payment', 'identity', 'transport', 'health', 'government', 'other']),
    country: z.string().length(2).toUpperCase(), // ISO 3166-1 alpha-2
    critical: z.boolean(),
    status: z.enum(['blocked', 'degraded', 'works', 'works-locked-bootloader']),
    // How the app blocks: Google Play Integrity, a bootloader check, or the app's own device/root check.
    mechanism: z.enum(['play-integrity', 'bootloader', 'device-check', 'unknown']).default('unknown'),
    integrity_level: z.enum(['basic', 'device', 'strong', 'unknown']).default('unknown'),
    tested: z.coerce.date(),
    // Test setup. Required so every entry shows *why* it fails, not just *that* it fails.
    rom: z.string(),
    android_version: z.coerce.string(),
    device: z.string().optional(),
    play_services: z.enum(['none', 'microg', 'gapps', 'unknown']),
    bootloader: z.enum(['locked', 'unlocked', 'unknown']),
    root: z.enum(['none', 'hidden', 'visible', 'unknown']), // hidden = rooted, but hidden from the app (e.g. Magisk DenyList)
    app_version: z.coerce.string().optional(),
    // Evidence that the failure is caused by Play Integrity (not root detection or missing Play services).
    evidence: z
      .object({
        error_message: z.string().optional(), // exact text shown by the app
        logcat: z.string().optional(), // relevant log line(s), e.g. from `adb logcat | grep -i integrity`
      })
      .default({}),
    web_alternative: z.boolean().optional(),
    notes: localized.partial().optional(),
    sources: z.array(z.url()).default([]),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    key: z.string(), // shared between translations, e.g. "arguments"
    order: z.number().default(99),
  }),
});

export const collections = { apps, pages };
