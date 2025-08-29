// API Route: /api/forest/alerts
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const GFW_API_BASE = 'https://production-api.globalforestwatch.org';
const GFW_DATA_API = 'https://data-api.globalforestwatch.org';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const lat = parseFloat(searchParams.get('lat') || '0');
    const lng = parseFloat(searchParams.get('lng') || '0');
    const startDate = searchParams.get('startDate') || '2024-01-01';
    const endDate = searchParams.get('endDate') || '2024-12-31';

    const token = process.env.GLOBAL_FOREST_WATCH_TOKEN;
    if (!token) {
      return NextResponse.json(
        { error: 'Global Forest Watch token not configured' },
        { status: 500 }
      );
    }

    // Get fire alerts
    const fireAlertsUrl = `${GFW_DATA_API}/dataset/viirs_fire_alerts/latest/query?sql=SELECT * FROM data WHERE latitude BETWEEN ${lat - 0.1} AND ${lat + 0.1} AND longitude BETWEEN ${lng - 0.1} AND ${lng + 0.1} AND alert_date BETWEEN '${startDate}' AND '${endDate}' ORDER BY alert_date DESC LIMIT 100`;
    
    const fireResponse = await fetch(fireAlertsUrl, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    // Get deforestation alerts
    const deforestationUrl = `${GFW_DATA_API}/dataset/umd_glad_landsat_alerts/latest/query?sql=SELECT * FROM data WHERE latitude BETWEEN ${lat - 0.1} AND ${lat + 0.1} AND longitude BETWEEN ${lng - 0.1} AND ${lng + 0.1} AND alert_date BETWEEN '${startDate}' AND '${endDate}' ORDER BY alert_date DESC LIMIT 100`;
    
    const deforestationResponse = await fetch(deforestationUrl, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    const fireAlerts = fireResponse.ok ? (await fireResponse.json()).data || [] : [];
    const deforestationAlerts = deforestationResponse.ok ? (await deforestationResponse.json()).data || [] : [];

    return NextResponse.json({
      location: { lat, lng },
      dateRange: { startDate, endDate },
      alerts: {
        fire: fireAlerts,
        deforestation: deforestationAlerts,
        total: fireAlerts.length + deforestationAlerts.length
      },
      summary: {
        fireAlertsCount: fireAlerts.length,
        deforestationAlertsCount: deforestationAlerts.length,
        riskLevel: calculateRiskLevel(fireAlerts.length + deforestationAlerts.length)
      }
    });

  } catch (error) {
    console.error('Error fetching forest alerts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch forest alerts' },
      { status: 500 }
    );
  }
}

function calculateRiskLevel(alertCount: number): string {
  if (alertCount === 0) return 'low';
  if (alertCount <= 5) return 'moderate';
  if (alertCount <= 15) return 'high';
  return 'critical';
}
