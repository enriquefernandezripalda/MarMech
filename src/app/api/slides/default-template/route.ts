/**
 * Default BTS Template API Route
 * 
 * Creates and returns the default BTS master template.
 */

import { NextResponse } from 'next/server';

const SLIDE_SERVICE_PORT = 3002;

/**
 * GET /api/slides/default-template
 * Get or create the default BTS master template
 */
export async function GET() {
  try {
    const response = await fetch(`http://localhost:${SLIDE_SERVICE_PORT}/templates/default`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to create default template' },
        { status: response.status }
      );
    }

    const template = await response.json();
    return NextResponse.json(template);
  } catch (error) {
    console.error('Default template error:', error);
    return NextResponse.json(
      { error: 'Failed to connect to slide generator service' },
      { status: 503 }
    );
  }
}
