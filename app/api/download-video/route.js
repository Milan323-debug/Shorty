import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const videoUrl = url.searchParams.get('url');
    
    if (!videoUrl) {
      return new NextResponse('Video URL is required', { status: 400 });
    }

    const response = await fetch(videoUrl, {
      headers: {
        'Origin': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch video');
    }

    const videoBlob = await response.blob();
    const headers = new Headers(response.headers);
    
    // Set content type if not present
    if (!headers.get('content-type')) {
      headers.set('content-type', 'video/mp4');
    }
    
    // Add CORS headers
    headers.set('Access-Control-Allow-Origin', '*');
    headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
    
    return new NextResponse(videoBlob, {
      status: 200,
      headers
    });
  } catch (error) {
    console.error('Video download error:', error);
    return new NextResponse('Failed to download video', { status: 500 });
  }
}