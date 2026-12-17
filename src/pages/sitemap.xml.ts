import works from '../data/works.json';
import {absolute, languages, workPath} from '../lib/site';

export function GET() {
  const paths = ['/', '/works/', '/cv/', '/contact/', '/sobre-o-trabalho-do-artista/',
    ...works.flatMap(w => languages.map(lang => workPath(lang, w.id)))];
  const xml = paths.map(p => '<url><loc>' + absolute(p) + '</loc></url>').join('\n');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+xml+'\n</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}});
}
