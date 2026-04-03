import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
    const response = NextResponse.next();
    response.headers.set('X-Standard-Version', '2026.02');
    return response;
}
