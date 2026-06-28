import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../prismaClient.js';

const router = express.Router();

// POST /auth/register
router.post('/register', async (req, res) => {
  const { email, password, role } = req.body;

  // Validate required fields
  if (!email || !password || !role) {
    return res.status(400).json({ message: 'Email, password, and role are required.' });
  }

  try {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists with this email.' });
    }

    // Encrypt the password
    const hashedPassword = bcrypt.hashSync(password, 8);

    // Save the new user to the db
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role: role, // 'PATIENT', 'DOCTOR', 'CLINIC', 'ADMIN'
      },
    });

    // Create a token
    const token = jwt.sign(
      { id: user.id, role: user.role }, 
      process.env.JWT_SECRET, 
      { expiresIn: '24h' }
    );

    // Exclude password from the returned user object
    const { password: _, ...userWithoutPassword } = user;

    res.status(201).json({ token, user: userWithoutPassword });
  } catch (err) {
    console.error('Registration error:', err.message);
    res.status(500).json({ message: 'Failed to register user.' });
  }
});

// POST /auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  try {
    // Include patient and doctor relations in the fetch
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        patient: {
          include: {
            location: true,
            appointments: true
          }
        }, 
        doctor: true
      }
    });

    if (!user) { 
      return res.status(404).json({ message: 'User not found.' }); 
    }

    // Prevent blocked or deleted users from logging in
    if (user.status !== 'ACTIVE') {
      return res.status(403).json({ message: `Account is ${user.status.toLowerCase()}. Please contact the clinic or administrator.` });
    }

    const passwordIsValid = bcrypt.compareSync(password, user.password);
    if (!passwordIsValid) { 
      return res.status(401).json({ message: 'Invalid password.' }); 
    }

    // Successful authentication
    const token = jwt.sign(
      { id: user.id, role: user.role }, 
      process.env.JWT_SECRET, 
      { expiresIn: '24h' }
    );

    const { password: _, ...userWithoutPassword } = user;

    res.status(200).json({ token, user: userWithoutPassword });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ message: 'Server error during login.' });
  }
});

// POST /auth/logout
router.post('/logout', (req, res) => {
  // Since JWTs are stateless, I handled logging out on the frontend 
  // by destroying the token.
  
  res.status(200).json({ message: 'Logged out successfully.' });
});

// DELETE /auth/user/:id
router.delete('/user/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid user ID format.' });
    }

    await prisma.user.update({
      where: { id },
      data: { status: 'DELETED' }
    });

    res.status(200).json({ message: 'User account soft-deleted successfully.' });
  } catch (error) {
    console.error(`Error deleting user ${req.params.id}:`, error);
    res.status(500).json({ message: 'Failed to delete user account.' });
  }
});

export default router;