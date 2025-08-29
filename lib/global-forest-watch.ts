// Global Forest Watch API Integration
const GFW_API_BASE = 'https://production-api.globalforestwatch.org';
const GFW_DATA_API = 'https://data-api.globalforestwatch.org';

interface ForestDataParams {
  lat: number;
  lng: number;
  startDate?: string;
  endDate?: string;
}

interface AlertData {
  lat: number;
  lng: number;
  confidence: string;
  bright_ti4: number;
  bright_ti5: number;
  frp: number;
  daynight: string;
  type: string;
  alert_date: string;
}

interface ForestLossData {
  year: number;
  area_ha: number;
  emissions: number;
}

export class GlobalForestWatchAPI {
  private token: string;

  constructor() {
    this.token = process.env.NEXT_PUBLIC_GLOBAL_FOREST_WATCH_TOKEN || '';
  }

  private async makeRequest(url: string, options: RequestInit = {}) {
    const headers = {
      'Authorization': `Bearer ${this.token}`,
      'Content-Type': 'application/json',
      ...options.headers,
    };

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      throw new Error(`GFW API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  // Get VIIRS fire alerts for a specific location
  async getFireAlerts(params: ForestDataParams): Promise<AlertData[]> {
    const { lat, lng, startDate = '2024-01-01', endDate = '2024-12-31' } = params;
    
    const url = `${GFW_DATA_API}/dataset/viirs_fire_alerts/latest/query?sql=SELECT * FROM data WHERE latitude BETWEEN ${lat - 0.1} AND ${lat + 0.1} AND longitude BETWEEN ${lng - 0.1} AND ${lng + 0.1} AND alert_date BETWEEN '${startDate}' AND '${endDate}' ORDER BY alert_date DESC LIMIT 100`;
    
    try {
      const data = await this.makeRequest(url);
      return data.data || [];
    } catch (error) {
      console.error('Error fetching fire alerts:', error);
      return [];
    }
  }

  // Get forest loss data for a specific area
  async getForestLoss(params: ForestDataParams): Promise<ForestLossData[]> {
    const { lat, lng } = params;
    
    // This is a simplified query - in production you'd use proper geometry
    const geostore = await this.createGeostore(lat, lng);
    
    try {
      const url = `${GFW_API_BASE}/forest-change/umd-loss-gain/admin/country/loss-by-year?forestType=&landCategory=&ifl=&period=2001-01-01,2023-12-31`;
      const data = await this.makeRequest(url);
      return data.data || [];
    } catch (error) {
      console.error('Error fetching forest loss data:', error);
      return [];
    }
  }

  // Get deforestation alerts (GLAD alerts)
  async getDeforestationAlerts(params: ForestDataParams) {
    const { lat, lng, startDate = '2024-01-01', endDate = '2024-12-31' } = params;
    
    const url = `${GFW_DATA_API}/dataset/umd_glad_landsat_alerts/latest/query?sql=SELECT * FROM data WHERE latitude BETWEEN ${lat - 0.1} AND ${lat + 0.1} AND longitude BETWEEN ${lng - 0.1} AND ${lng + 0.1} AND alert_date BETWEEN '${startDate}' AND '${endDate}' ORDER BY alert_date DESC LIMIT 100`;
    
    try {
      const data = await this.makeRequest(url);
      return data.data || [];
    } catch (error) {
      console.error('Error fetching deforestation alerts:', error);
      return [];
    }
  }

  // Create a geostore for a point (simplified)
  async createGeostore(lat: number, lng: number) {
    const geometry = {
      type: "Point",
      coordinates: [lng, lat]
    };

    try {
      const response = await this.makeRequest(`${GFW_API_BASE}/geostore`, {
        method: 'POST',
        body: JSON.stringify({ geojson: geometry }),
      });
      return response.data.id;
    } catch (error) {
      console.error('Error creating geostore:', error);
      return null;
    }
  }

  // Get forest statistics for a region
  async getForestStats(geostoreId: string) {
    try {
      const url = `${GFW_API_BASE}/forest-change/umd-loss-gain/admin/geostore/${geostoreId}?forestType=&landCategory=&period=2001-01-01,2023-12-31`;
      const data = await this.makeRequest(url);
      return data.data;
    } catch (error) {
      console.error('Error fetching forest stats:', error);
      return null;
    }
  }

  // Get biodiversity data
  async getBiodiversityData(params: ForestDataParams) {
    const { lat, lng } = params;
    
    try {
      // This would typically use a more specific biodiversity API endpoint
      const url = `${GFW_API_BASE}/biodiversity/species-by-country/country/iso?period=2001-01-01,2023-12-31`;
      const data = await this.makeRequest(url);
      return data.data || [];
    } catch (error) {
      console.error('Error fetching biodiversity data:', error);
      return [];
    }
  }
}

export const gfwAPI = new GlobalForestWatchAPI();

// Helper functions for React components
export const useForestData = () => {
  const getLocationAlerts = async (lat: number, lng: number) => {
    const fireAlerts = await gfwAPI.getFireAlerts({ lat, lng });
    const deforestationAlerts = await gfwAPI.getDeforestationAlerts({ lat, lng });
    
    return {
      fireAlerts,
      deforestationAlerts,
      totalAlerts: fireAlerts.length + deforestationAlerts.length
    };
  };

  const getForestHealth = async (lat: number, lng: number) => {
    const geostore = await gfwAPI.createGeostore(lat, lng);
    if (!geostore) return null;
    
    const stats = await gfwAPI.getForestStats(geostore);
    return stats;
  };

  return {
    getLocationAlerts,
    getForestHealth,
    gfwAPI
  };
};
