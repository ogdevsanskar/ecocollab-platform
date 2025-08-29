// API Route: /api/nasa/satellite-data
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const NASA_API_BASE = 'https://api.nasa.gov';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const lat = parseFloat(searchParams.get('lat') || '0');
    const lng = parseFloat(searchParams.get('lng') || '0');
    const date = searchParams.get('date') || '2023-01-01';
    const dim = parseFloat(searchParams.get('dim') || '0.10');

    const apiKey = process.env.NASA_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'NASA API key not configured' },
        { status: 500 }
      );
    }

    // Get Earth imagery
    const imageryUrl = `${NASA_API_BASE}/planetary/earth/imagery?lon=${lng}&lat=${lat}&date=${date}&dim=${dim}&api_key=${apiKey}`;
    
    // Get Earth assets (metadata)
    const assetsUrl = `${NASA_API_BASE}/planetary/earth/assets?lon=${lng}&lat=${lat}&date=${date}&dim=${dim}&api_key=${apiKey}`;
    
    const [assetsResponse] = await Promise.all([
      fetch(assetsUrl)
    ]);

    const assets = assetsResponse.ok ? await assetsResponse.json() : null;

    return NextResponse.json({
      location: { lat, lng },
      date,
      imagery: {
        url: imageryUrl,
        metadata: assets
      },
      satellite_data: {
        source: 'Landsat',
        resolution: `${dim} degrees`,
        coordinates: [lng, lat],
        acquisition_date: date
      }
    });

  } catch (error) {
    console.error('Error fetching NASA satellite data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch satellite data' },
      { status: 500 }
    );
  }
}
