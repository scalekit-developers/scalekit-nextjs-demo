import { getAuthorizationUrl } from '@/app/actions/login';
import { NextRequest, NextResponse } from 'next/server';

// GET /api/auth/login: the same login the /login page's forms start, as one request.
// Optional query parameters: connectionId, organizationId, email.
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const url = await getAuthorizationUrl({
    connectionId: params.get('connectionId') ?? undefined,
    organizationId: params.get('organizationId') ?? undefined,
    email: params.get('email') ?? undefined,
  });
  return NextResponse.redirect(url);
}
