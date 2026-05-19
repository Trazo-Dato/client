const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const mongoUri = 'mongodb+srv://atoscano_db_user:Frv3aH2DAV6MsS8M@cluster0.obztrev.mongodb.net/db_trazo_dato?appName=Cluster0';

async function run() {
  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB');

  const User = mongoose.model('User', new mongoose.Schema({}, { strict: false, collection: 'users' }));
  const email = 'leinalorenalopez@gmail.com';
  
  const hashedPassword = bcrypt.hashSync('123456', 10);
  
  const result = await User.updateOne(
    { email },
    { $set: { password: hashedPassword } }
  );
  
  console.log('Update result:', result);
  await mongoose.disconnect();
}

run().catch(console.error);
