// NASA API Integration
const NASA_API_BASE = 'https://api.nasa.gov';
const NASA_EARTHDATA_BASE = 'https://earthdata.nasa.gov';

interface SatelliteImageParams {
  lat: number;
  lng: number;
  date?: string;
  dim?: number;
  api_key?: string;
}

interface APODData {
  date: string;
  explanation: string;
  hdurl?: string;
  media_type: string;
  service_version: string;
  title: string;
  url: string;
}

interface EarthImageryData {
  date: string;
  id: string;
  resource: {
    dataset: string;
    planet: string;
  };
  caption: string;
  image: string;
}

interface WeatherData {
  AT: { av: number; ct: number; mn: number; mx: number };
  HWS: { av: number; ct: number; mn: number; mx: number };
  PRE: { av: number; ct: number; mn: number; mx: number };
  WD: { most_common: { compass_point: string; ct: number; compass_degrees: number } };
}

export class NASAAPI {
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.NEXT_PUBLIC_NASA_API_KEY || 'DEMO_KEY';
  }

  private async makeRequest(url: string, options: RequestInit = {}) {
    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(`NASA API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  // Get Astronomy Picture of the Day
  async getAPOD(date?: string): Promise<APODData> {
    const dateParam = date ? `&date=${date}` : '';
    const url = `${NASA_API_BASE}/planetary/apod?api_key=${this.apiKey}${dateParam}`;
    
    try {
      const data = await this.makeRequest(url);
      return data;
    } catch (error) {
      console.error('Error fetching APOD:', error);
      throw error;
    }
  }

  // Get Earth Imagery
  async getEarthImagery(params: SatelliteImageParams): Promise<string> {
    const { lat, lng, date = '2023-01-01', dim = 0.10 } = params;
    const url = `${NASA_API_BASE}/planetary/earth/imagery?lon=${lng}&lat=${lat}&date=${date}&dim=${dim}&api_key=${this.apiKey}`;
    
    try {
      // This returns an image URL directly
      return url;
    } catch (error) {
      console.error('Error fetching Earth imagery:', error);
      throw error;
    }
  }

  // Get Earth Assets (metadata about available images)
  async getEarthAssets(params: SatelliteImageParams) {
    const { lat, lng, date = '2023-01-01', dim = 0.10 } = params;
    const url = `${NASA_API_BASE}/planetary/earth/assets?lon=${lng}&lat=${lat}&date=${date}&dim=${dim}&api_key=${this.apiKey}`;
    
    try {
      const data = await this.makeRequest(url);
      return data;
    } catch (error) {
      console.error('Error fetching Earth assets:', error);
      return null;
    }
  }

  // Get Mars Weather Data (from InSight mission)
  async getMarsWeather(): Promise<WeatherData | null> {
    const url = `${NASA_API_BASE}/insight_weather/?api_key=${this.apiKey}&feedtype=json&ver=1.0`;
    
    try {
      const data = await this.makeRequest(url);
      
      // Get the latest sol (Martian day) data
      const solKeys = data.sol_keys;
      if (solKeys && solKeys.length > 0) {
        const latestSol = solKeys[solKeys.length - 1];
        return data[latestSol];
      }
      return null;
    } catch (error) {
      console.error('Error fetching Mars weather:', error);
      return null;
    }
  }

  // Get Near Earth Objects (NEOs)
  async getNearEarthObjects(startDate: string, endDate: string) {
    const url = `${NASA_API_BASE}/neo/rest/v1/feed?start_date=${startDate}&end_date=${endDate}&api_key=${this.apiKey}`;
    
    try {
      const data = await this.makeRequest(url);
      return data;
    } catch (error) {
      console.error('Error fetching NEOs:', error);
      return null;
    }
  }

  // Get Mars Rover Photos
  async getMarsRoverPhotos(rover: string = 'curiosity', sol: number = 1000, camera?: string) {
    let url = `${NASA_API_BASE}/mars-photos/api/v1/rovers/${rover}/photos?sol=${sol}&api_key=${this.apiKey}`;
    if (camera) {
      url += `&camera=${camera}`;
    }
    
    try {
      const data = await this.makeRequest(url);
      return data.photos || [];
    } catch (error) {
      console.error('Error fetching Mars rover photos:', error);
      return [];
    }
  }

  // Get EPIC (Earth Polychromatic Imaging Camera) images
  async getEPICImages(date?: string) {
    const dateStr = date || new Date().toISOString().split('T')[0];
    const url = `${NASA_API_BASE}/EPIC/api/natural/date/${dateStr}?api_key=${this.apiKey}`;
    
    try {
      const data = await this.makeRequest(url);
      return data.map((item: any) => ({
        ...item,
        image_url: `${NASA_API_BASE}/EPIC/archive/natural/${dateStr.replace(/-/g, '/')}/png/${item.image}.png?api_key=${this.apiKey}`
      }));
    } catch (error) {
      console.error('Error fetching EPIC images:', error);
      return [];
    }
  }

  // Get Exoplanet data
  async getExoplanets(limit: number = 10) {
    // Note: This would typically use the NASA Exoplanet Archive API
    // For now, we'll use a placeholder structure
    const url = `https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=select+top+${limit}+pl_name,hostname,discoverymethod,disc_year+from+ps&format=json`;
    
    try {
      const data = await this.makeRequest(url);
      return data;
    } catch (error) {
      console.error('Error fetching exoplanets:', error);
      return [];
    }
  }

  // Get Solar System data
  async getSolarSystemData() {
    // This would typically be from JPL's Solar System Dynamics API
    // For now, return structured data
    return {
      planets: [
        { name: 'Mercury', distance_from_sun: '57.9 million km', orbital_period: '88 days' },
        { name: 'Venus', distance_from_sun: '108.2 million km', orbital_period: '225 days' },
        { name: 'Earth', distance_from_sun: '149.6 million km', orbital_period: '365 days' },
        { name: 'Mars', distance_from_sun: '227.9 million km', orbital_period: '687 days' },
        { name: 'Jupiter', distance_from_sun: '778.5 million km', orbital_period: '12 years' },
        { name: 'Saturn', distance_from_sun: '1.43 billion km', orbital_period: '29 years' },
        { name: 'Uranus', distance_from_sun: '2.88 billion km', orbital_period: '84 years' },
        { name: 'Neptune', distance_from_sun: '4.50 billion km', orbital_period: '165 years' }
      ]
    };
  }

  // Get Climate Change and Global Warming data
  async getClimateData() {
    // This would integrate with NASA's climate data APIs
    const url = `${NASA_API_BASE}/planetary/earth/temperature?api_key=${this.apiKey}`;
    
    try {
      // For now, return sample data structure
      return {
        global_temperature_anomaly: 1.1,
        co2_level: 421.08,
        arctic_sea_ice_extent: 4.92,
        land_ocean_temperature_index: 1.02,
        last_updated: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error fetching climate data:', error);
      return null;
    }
  }
}

export const nasaAPI = new NASAAPI();

// Helper hooks for React components
export const useNASAData = () => {
  const getLocationSatelliteData = async (lat: number, lng: number) => {
    try {
      const earthImagery = await nasaAPI.getEarthImagery({ lat, lng });
      const earthAssets = await nasaAPI.getEarthAssets({ lat, lng });
      
      return {
        imagery: earthImagery,
        assets: earthAssets
      };
    } catch (error) {
      console.error('Error getting satellite data:', error);
      return null;
    }
  };

  const getDailyAstronomy = async () => {
    try {
      const apod = await nasaAPI.getAPOD();
      const epicImages = await nasaAPI.getEPICImages();
      
      return {
        apod,
        epicImages: epicImages.slice(0, 3) // Get first 3 images
      };
    } catch (error) {
      console.error('Error getting astronomy data:', error);
      return null;
    }
  };

  const getEnvironmentalData = async () => {
    try {
      const climateData = await nasaAPI.getClimateData();
      return climateData;
    } catch (error) {
      console.error('Error getting environmental data:', error);
      return null;
    }
  };

  return {
    getLocationSatelliteData,
    getDailyAstronomy,
    getEnvironmentalData,
    nasaAPI
  };
};
