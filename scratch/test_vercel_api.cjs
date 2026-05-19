const fetch = require('node-fetch-native');

async function run() {
  const loginUrl = 'https://trazo-dato.vercel.app/api/auth/login';
  const loginRes = await fetch(loginUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'leinalorenalopez@gmail.com',
      password: '123456'
    })
  });
  
  console.log('Login Response Status:', loginRes.status);
  const loginData = await loginRes.json();
  if (loginRes.status !== 200) {
    console.error('Login failed:', loginData);
    return;
  }
  
  const token = loginData.token;
  console.log('Token received successfully');
  
  const historyUrl = 'https://trazo-dato.vercel.app/api/history';
  const historyRes = await fetch(historyUrl, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  console.log('History Response Status:', historyRes.status);
  const historyData = await historyRes.text();
  console.log('History Response Body:', historyData);
}

run().catch(console.error);
