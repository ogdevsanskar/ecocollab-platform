// API Route: /api/nasa/climate-data
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const NASA_API_BASE = 'https://api.nasa.gov';

export async function GET(request: NextRequest) {
  try {
    const apiKey = process.env.NASA_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'NASA API key not configured' },
        { status: 500 }
      );
    }

    // Get APOD (Astronomy Picture of the Day) for environmental awareness
    const apodUrl = `${NASA_API_BASE}/planetary/apod?api_key=${apiKey}`;
    const apodResponse = await fetch(apodUrl);
    const apod = apodResponse.ok ? await apodResponse.json() : null;

    // Mock climate data (in a real implementation, this would come from NASA's climate APIs)
    const climateData = {
      global_temperature_anomaly: 1.1,
      co2_level: 421.08,
      arctic_sea_ice_extent: 4.92,
      land_ocean_temperature_index: 1.02,
      methane_level: 1917.0,
      nitrous_oxide_level: 334.5,
      last_updated: new Date().toISOString(),
      data_sources: [
        'NASA Goddard Institute for Space Studies (GISS)',
        'NASA Global Climate Change and Global Warming',
        'NOAA Earth System Research Laboratory'
      ]
    };

    // Get Near Earth Objects for additional space awareness
    const today = new Date().toISOString().split('T')[0];
    const neoUrl = `${NASA_API_BASE}/neo/rest/v1/feed?start_date=${today}&end_date=${today}&api_key=${apiKey}`;
    const neoResponse = await fetch(neoUrl);
    const neoData = neoResponse.ok ? await neoResponse.json() : null;

    return NextResponse.json({
      climate: climateData,
      space_awareness: {
        apod: apod,
        near_earth_objects: neoData?.near_earth_objects?.[today] || []
      },
      environmental_indicators: {
        temperature_trend: 'increasing',
        co2_trend: 'increasing',
        ice_trend: 'decreasing',
        risk_level: 'high'
      },
      recommendations: [
        'Increase renewable energy adoption',
        'Support reforestation projects',
        'Reduce carbon emissions',
        'Monitor local environmental changes'
      ]
    });

  } catch (error) {
    console.error('Error fetching NASA climate data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch climate data' },
      { status: 500 }
    );
  }
}
