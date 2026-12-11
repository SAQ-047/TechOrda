import { revalidateTag } from 'next/cache';
import { COURSES_TAG } from '@/lib/cache-tag';

export async function POST(request: Request) {
  const secret = process.env.INVALIDATION_SECRET;
  if (!secret) return Response.json({ error: 'Server is not configured' }, { status: 503 });
  if (request.headers.get('authorization') !== `Bearer ${secret}`) {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }
  revalidateTag(COURSES_TAG, 'max');
  return Response.json({ revalidated: COURSES_TAG, profile: 'max' }, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
