import type { APIRoute } from 'astro';
import { cvPdf } from '../../lib/cv-pdf';

export const GET: APIRoute = async () =>
  new Response(new Uint8Array(await cvPdf('en')), { headers: { 'Content-Type': 'application/pdf' } });
