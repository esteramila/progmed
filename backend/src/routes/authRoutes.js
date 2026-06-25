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
        role: role, // Must match your Prisma enum: 'PATIENT', 'DOCTOR', 'CLINIC', or 'ADMIN'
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
    // UPDATED: Include patient and doctor relations in the fetch
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        patient: true, // Attaches the patient profile to the user object
        doctor: true   // Attaches the doctor profile to the user object
      }
    });

    if (!user) { 
      return res.status(404).json({ message: 'User not found.' }); 
    }

    // Prevent blocked or deleted users from logging in
    if (user.status !== 'ACTIVE') {
      return res.status(403).json({ message: `Account is ${user.status.toLowerCase()}. Please contact support.` });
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

    // The returned user object now natively includes user.patient and user.doctor
    res.status(200).json({ token, user: userWithoutPassword });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ message: 'Server error during login.' });
  }
});

// POST /auth/verify-email
router.post('/verify-email', async (req, res) => {
  const { token } = req.body;
  
  if (!token) {
    return res.status(400).json({ message: 'Verification token is required.' });
  }

  try {
    // In a full implementation, you would decode the token, find the user, 
    // and update an `isEmailVerified` field in the database.
    // Example: jwt.verify(token, process.env.JWT_SECRET);
    
    res.status(200).json({ message: 'Email verified successfully.' });
  } catch (err) {
    console.error('Email verification error:', err);
    res.status(400).json({ message: 'Invalid or expired verification token.' });
  }
});

// POST /auth/forgot-password
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: 'Email is required.' });
  }

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    
    if (!user) {
      // Don't leak that the email doesn't exist for security reasons
      return res.status(200).json({ message: 'If that email is in our system, a reset link has been sent.' });
    }

    // TODO: Generate a reset token/code, save it to the DB (or put it in a JWT),
    // and send an email to the user using Nodemailer or a similar service.

    res.status(200).json({ message: 'If that email is in our system, a reset link has been sent.' });
  } catch (err) {
    console.error('Forgot password error:', err.message);
    res.status(500).json({ message: 'Failed to process password reset request.' });
  }
});

// POST /auth/reset-password
router.post('/reset-password', async (req, res) => {
  const { code, newPassword } = req.body;

  if (!code || !newPassword) {
    return res.status(400).json({ message: 'Reset code and new password are required.' });
  }

  try {
    // TODO: Verify the 'code' (JWT or database lookup).
    // Extract the associated user ID from the valid code.
    // const userId = ... 

    // const hashedPassword = bcrypt.hashSync(newPassword, 8);
    // await prisma.user.update({
    //   where: { id: userId },
    //   data: { password: hashedPassword }
    // });

    res.status(200).json({ message: 'Password has been successfully reset.' });
  } catch (err) {
    console.error('Reset password error:', err.message);
    res.status(400).json({ message: 'Invalid or expired reset code.' });
  }
});

// POST /auth/logout
router.post('/logout', (req, res) => {
  // Since JWTs are stateless, logging out is typically handled on the frontend 
  // by destroying the token. However, if you are using a token blacklist 
  // or tracking active sessions in the database, you would handle that logic here.
  
  res.status(200).json({ message: 'Logged out successfully.' });
});

// DELETE /auth/user/:id - Delete a user account directly (for users without profiles)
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