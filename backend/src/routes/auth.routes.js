const router = require('express').Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = require('../prisma');

/**
 * SIGNUP
 */
router.post('/signup', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password required' });
  }

  try {
    const hash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { email, password: hash }
    });

    return res.status(201).json({
      id: user.id,
      email: user.email,
      role: user.role
    });

  } catch (err) {
    console.error('Signup error details:', {
      code: err.code,
      message: err.message,
      meta: err.meta,
      fullError: err
    });

    if (err.code === 'P2002') {
      return res.status(409).json({ message: 'User already exists' });
    }

    // Send detailed error in development
    return res.status(500).json({ 
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
});

/**
 * LOGIN
 */
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password required' });
  }

  try {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: '15m' }
    );

    return res.json({ accessToken: token });

  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});
router.post('/Dashboard',async(req,res)=>{
  res.send("Dasboard route is working")
  
})

module.exports = router;
