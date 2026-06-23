import express from 'express';
import prisma from '../prismaClient.js'; // Ensure this matches your project structure

const router = express.Router();

// 1. GET /patients - Fetch all patients
router.get('/', async (req, res) => {
  try {
    const patients = await prisma.patient.findMany({
      include: {
        location: true,
        user: {
          select: {
            id: true,
            email: true,
            role: true,
            status: true,
            // Exclude password for security
          },
        },
      },
    });
    res.status(200).json(patients);
  } catch (error) {
    console.error('Error fetching patients:', error);
    res.status(500).json({ error: 'Failed to fetch patients list.' });
  }
});

// 2. GET /patients/:id - Fetch details for a specific patient
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid patient ID format.' });
    }

    const patient = await prisma.patient.findUnique({
      where: { id },
      include: {
        location: true,
        user: {
          select: {
            id: true,
            email: true,
            role: true,
            status: true,
          },
        },
        // appointments: true // Optional: uncomment if you want to pull their schedule history
      },
    });

    if (!patient) {
      return res.status(404).json({ error: `Patient with ID ${id} not found.` });
    }

    res.status(200).json(patient);
  } catch (error) {
    console.error(`Error fetching patient ${req.params.id}:`, error);
    res.status(500).json({ error: `Failed to fetch details for patient ID: ${req.params.id}` });
  }
});

// 3. POST /patients - Register a new patient profile
router.post('/', async (req, res) => {
  try {
    const {
      lastName,
      firstName,
      phoneNumber,
      birthDate,
      gender,
      cnp,
      userId,
      locationId,
    } = req.body;

    // Validate mandatory fields
    if (!lastName || !firstName || !cnp || !userId || !locationId) {
      return res.status(400).json({ error: 'Missing mandatory profile fields.' });
    }

    const newPatient = await prisma.patient.create({
      data: {
        lastName,
        firstName,
        phoneNumber,
        birthDate: new Date(birthDate), // Convert standard ISO string to JS Date
        gender,
        cnp,
        userId: parseInt(userId),
        locationId: parseInt(locationId),
      },
    });

    res.status(201).json(newPatient);
  } catch (error) {
    console.error('Error creating patient:', error);
    // Handle unique constraint violation for CNP or UserId
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'A patient profile already exists with this CNP or User ID.' });
    }
    res.status(500).json({ error: 'Failed to register new patient.' });
  }
});

// 4. PUT /patients/:id - Update patient details
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid patient ID format.' });
    }

    const updateData = { ...req.body };

    // Format fields correctly if they are part of the updates
    if (updateData.birthDate) updateData.birthDate = new Date(updateData.birthDate);
    if (updateData.userId) updateData.userId = parseInt(updateData.userId);
    if (updateData.locationId) updateData.locationId = parseInt(updateData.locationId);

    const updatedPatient = await prisma.patient.update({
      where: { id },
      data: updateData,
    });

    res.status(200).json(updatedPatient);
  } catch (error) {
    console.error(`Error updating patient ${req.params.id}:`, error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Patient profile record not found to update.' });
    }
    res.status(500).json({ error: `Failed to update details for patient ID: ${req.params.id}` });
  }
});

// 5. DELETE /patients/:id - Delete patient record
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid patient ID format.' });
    }

    // Option A: Hard Delete (Will fail if there are existing appointments due to foreign key constraints)
    /*
    const deletedPatient = await prisma.patient.delete({
      where: { id },
    });
    */
    // Option B: Soft Delete via the User relationship (Recommended approach for health platforms)
    
    const targetPatient = await prisma.patient.findUnique({ where: { id } });
    if (!targetPatient) return res.status(404).json({ error: 'Patient not found.' });
    
    await prisma.user.update({
      where: { id: targetPatient.userId },
      data: { status: 'DELETED' }
    });
    

    res.status(200).json({
      message: `Patient ID ${id} deleted successfully.`,
      patient: targetPatient,
    });
  } catch (error) {
    console.error(`Error deleting patient ${req.params.id}:`, error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Patient profile record not found to delete.' });
    }
    res.status(500).json({ error: `Failed to delete patient ID: ${req.params.id}. Ensure no historic appointments rely on this record.` });
  }
});

export default router;