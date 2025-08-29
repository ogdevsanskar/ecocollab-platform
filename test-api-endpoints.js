// API Endpoints Smoke Test
// Tests all major API endpoints to ensure they return valid JSON

const http = require('http');
const https = require('https');
const { URL } = require('url');

const BASE_URL = 'http://localhost:3000';

const endpoints = [
  {
    name: 'Forest Alerts',
    url: '/api/forest/alerts?lat=40.7128&lng=-74.0060&startDate=2024-01-01&endDate=2024-12-31',
    method: 'GET'
  },
  {
    name: 'NASA Satellite Data',
    url: '/api/nasa/satellite-data?lat=40.7128&lng=-74.0060&date=2023-01-01&dim=0.10',
    method: 'GET'
  },
  {
    name: 'NASA Climate Data',
    url: '/api/nasa/climate-data',
    method: 'GET'
  },
  {
    name: 'Environmental Data - All',
    url: '/api/environmental-data?type=all',
    method: 'GET'
  },
  {
    name: 'Environmental Data - Deforestation',
    url: '/api/environmental-data?type=deforestation',
    method: 'GET'
  },
  {
    name: 'Stripe Payment Intent',
    url: '/api/stripe/create-payment-intent',
    method: 'POST',
    body: {
      amount: 2500, // $25.00
      currency: 'usd',
      description: 'Test donation for environmental project',
      metadata: {
        projectId: 'test-project',
        donorName: 'Test User'
      }
    }
  }
];

function makeRequest(url, options = {}) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(url);
    const client = parsedUrl.protocol === 'https:' ? https : http;
    
    const requestOptions = {
      hostname: parsedUrl.hostname,
      port: parsedUrl.port,
      path: parsedUrl.pathname + parsedUrl.search,
      method: options.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    };
    
    const req = client.request(requestOptions, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          statusText: res.statusMessage,
          data: data,
          ok: res.statusCode >= 200 && res.statusCode < 300
        });
      });
    });
    
    req.on('error', (error) => {
      reject(error);
    });
    
    if (options.body) {
      req.write(JSON.stringify(options.body));
    }
    
    req.end();
  });
}

async function testEndpoint(endpoint) {
  try {
    console.log(`\n🧪 Testing: ${endpoint.name}`);
    console.log(`   URL: ${endpoint.url}`);
    
    const options = {
      method: endpoint.method,
      headers: {
        'Content-Type': 'application/json',
      }
    };
    
    if (endpoint.body) {
      options.body = endpoint.body;
    }
    
    const response = await makeRequest(`${BASE_URL}${endpoint.url}`, options);
    
    console.log(`   Status: ${response.status} ${response.statusText}`);
    
    if (!response.ok) {
      console.log(`   ❌ FAIL: HTTP ${response.status}`);
      console.log(`   Error: ${response.data.substring(0, 200)}...`);
      return false;
    }
    
    let data;
    try {
      data = JSON.parse(response.data);
      console.log(`   ✅ SUCCESS: Valid JSON response`);
    } catch (e) {
      console.log(`   ❌ FAIL: Invalid JSON response`);
      console.log(`   Response: ${response.data.substring(0, 200)}...`);
      return false;
    }
    
    // Basic validation
    if (endpoint.name.includes('Forest Alerts')) {
      if (data.alerts && typeof data.alerts === 'object') {
        console.log(`   📊 Data: ${data.alerts.fire?.length || 0} fire alerts, ${data.alerts.deforestation?.length || 0} deforestation alerts`);
      }
    } else if (endpoint.name.includes('NASA Climate')) {
      if (data.climate) {
        console.log(`   📊 Data: CO2 ${data.climate.co2_level}ppm, Temp anomaly +${data.climate.global_temperature_anomaly}°C`);
      }
    } else if (endpoint.name.includes('Satellite')) {
      if (data.imagery) {
        console.log(`   📊 Data: Satellite imagery available for ${data.location?.lat}, ${data.location?.lng}`);
      }
    } else if (endpoint.name.includes('Environmental')) {
      if (data.success && data.data) {
        const types = Object.keys(data.data);
        console.log(`   📊 Data: ${types.join(', ')} (${types.length} types)`);
      }
    } else if (endpoint.name.includes('Stripe')) {
      if (data.client_secret) {
        console.log(`   📊 Data: Payment intent created with client secret`);
      }
    }
    
    return true;
  } catch (error) {
    console.log(`   ❌ FAIL: ${error.message}`);
    return false;
  }
}

async function runSmokeTests() {
  console.log('🚀 Starting API Endpoints Smoke Test');
  console.log('=' .repeat(50));
  
  let passed = 0;
  let failed = 0;
  
  for (const endpoint of endpoints) {
    const success = await testEndpoint(endpoint);
    if (success) {
      passed++;
    } else {
      failed++;
    }
  }
  
  console.log('\n' + '=' .repeat(50));
  console.log('📋 TEST SUMMARY');
  console.log(`✅ Passed: ${passed}`);
  console.log(`❌ Failed: ${failed}`);
  console.log(`📊 Total:  ${passed + failed}`);
  
  if (failed === 0) {
    console.log('\n🎉 All API endpoints are working correctly!');
  } else {
    console.log('\n⚠️  Some endpoints need attention. Check the logs above.');
  }
  
  return failed === 0;
}

// Run the tests
if (require.main === module) {
  runSmokeTests().then(success => {
    process.exit(success ? 0 : 1);
  });
}

module.exports = { runSmokeTests, testEndpoint };
