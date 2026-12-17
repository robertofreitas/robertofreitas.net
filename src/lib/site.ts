export const origin = 'https://robertofreitas.net';
export const languages = ['pt','en','es','fr'] as const;
export type Language = typeof languages[number];
export const workPath = (lang:Language, id:string) => '/' + lang + '/' + id + '/';
export const absolute = (path:string) => new URL(path, origin).href;

import translations from '../data/translations.json';
const phrases: Record<string, {es:string;fr:string}> = translations;
export function translate(pt:string, language: 'es'|'fr') {
  const key = pt.normalize('NFC').replace(/\s+/g,' ').trim();
  return phrases[key]?.[language] ?? pt;
}
