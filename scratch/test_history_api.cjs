const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

const mongoUri = 'mongodb+srv://atoscano_db_user:Frv3aH2DAV6MsS8M@cluster0.obztrev.mongodb.net/db_trazo_dato?appName=Cluster0';
const jwtSecret = 'trazo-dato-secret-2026-unicordoba';

async function run() {
  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB');

  const User = mongoose.model('User', new mongoose.Schema({}, { strict: false, collection: 'users' }));
  const users = await User.find().lean();
  console.log(`Found ${users.length} users`);
  for (const user of users) {
    console.log(`User: ${user.email}, ID: ${user._id}`);
    
    // Generar un JWT token válido
    const token = jwt.sign(
      { userId: user._id.toString(), role: user.role || 'teacher' },
      jwtSecret,
      { expiresIn: '7d' }
    );

    // Llamar al endpoint /api/history
    const url = 'http://localhost:3001/api/history';
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    console.log(`-> Response Status for ${user.email}:`, response.status);
    const text = await response.text();
    if (response.status !== 200) {
      console.log('-> Response Body:', text);
    } else {
      const parsed = JSON.parse(text);
      console.log(`-> History count: ${parsed.history.length}`);
    }
  }

  console.log('Generated token:', token);

  // Llamar al endpoint /api/history
  const url = 'http://localhost:3001/api/history';
  const response = await fetch(url, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  console.log('Response Status:', response.status);
  const text = await response.text();
  console.log('Response Body:', text);

  await mongoose.disconnect();
}

run().catch(console.error);
