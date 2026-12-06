import { NextResponse } from 'next/server';
import { bookingSchema, type BookingResult } from '@/lib/validations';

/**
 * Booking enquiry endpoint.
 *
 * Validates the payload and forwards it as JSON to BOOKING_WEBHOOK_URL
 * (Formspree, Make, Zapier, Google Apps Script, Slack, n8n, ...).
 * With no webhook configured it says so honestly (501), and the UI offers
 * a pre-filled WhatsApp message instead, so no lead is ever lost.
 */

const windows = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const hits = (windows.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  windows.set(key, hits);
  return hits.length > MAX_REQUESTS;
}

const reply = (body: BookingResult, status: number) =>
  NextResponse.json(body, { status });

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (isRateLimited(ip)) {
    return reply(
      {
        ok: false,
        status: 'rate_limited',
        message: 'Too many requests, please wait a minute.',
      },
      429,
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return reply(
      { ok: false, status: 'validation_error', message: 'Invalid request.' },
      400,
    );
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success || parsed.data.website) {
    return reply(
      {
        ok: false,
        status: 'validation_error',
        message: 'Please check the highlighted fields.',
      },
      400,
    );
  }

  const webhookUrl = process.env.BOOKING_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return reply(
      {
        ok: false,
        status: 'provider_not_configured',
        message: 'Online delivery is not configured yet.',
      },
      501,
    );
  }

  const lead: Partial<typeof parsed.data> = { ...parsed.data };
  delete lead.website;
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const token = process.env.BOOKING_WEBHOOK_TOKEN?.trim();
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({ submittedAt: new Date().toISOString(), ...lead }),
    });
    if (!upstream.ok) throw new Error(`Webhook responded ${upstream.status}`);

    return reply(
      {
        ok: true,
        status: 'delivered',
        message: 'Our creative director will call or WhatsApp you within 4 hours.',
      },
      200,
    );
  } catch (error) {
    console.error('[booking] delivery failed', error);
    return reply(
      {
        ok: false,
        status: 'error',
        message: 'We could not deliver your enquiry right now.',
      },
      502,
    );
  }
}
