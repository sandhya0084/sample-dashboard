const prisma = require('../src/prisma');
const bcrypt = require('bcrypt');

(async () => {
  const hash = await bcrypt.hash('password', 10);

  await prisma.user.create({
    data: {
      email: 'admin@test.com',
      password: hash,
      role: 'ADMIN'
    }
  });

  console.log('✅ Seed data created');
  process.exit();
})();
