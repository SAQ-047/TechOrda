import { redirect } from 'next/navigation';
import { safeReturnTo, type Query } from '@/lib/url';
export default async function Legacy({ searchParams }: { searchParams: Promise<Query> }) {
  redirect(safeReturnTo((await searchParams).returnTo));
}
