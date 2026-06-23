import express from 'express';
import prisma from '../prismaClient.js'; // Ensure this points to your Prisma client instance

const router = express.Router();

// GET /doctors - Fetch all doctors
router.get('/', async (req, res) => {
  try {
    const doctors = await prisma.doctor.findMany({
      include: {
        location: true,
        services: true,
        user: {
          select: {
            id: true,
            email: true,
            role: true,
            status: true,
            // Password excluded
          },
        },
      },
    });
    res.status(200).json(doctors);
  } catch (error) {
    console.error('Error fetching doctors:', error);
    res.status(500).json({ message: 'Failed to fetch doctors list.' });
  }
});

// GET /doctors/:id - Fetch a single doctor
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid doctor ID format.' });
    }

    const doctor = await prisma.doctor.findUnique({
      where: { id },
      include: {
        location: true,
        services: true,
        schedules: true, // Included schedules for frontend calendar rendering
        user: {
          select: { id: true, email: true, role: true, status: true },
        },
      },
    });

    if (!doctor) {
      return res.status(404).json({ message: `Doctor with ID ${id} not found.` });
    }

    res.status(200).json(doctor);
  } catch (error) {
    console.error(`Error fetching doctor ${req.params.id}:`, error);
    res.status(500).json({ message: `Failed to fetch doctor with ID: ${req.params.id}` });
  }
});

// POST /doctors - Create a new doctor
router.post('/', async (req, res) => {
  try {
    const {
      lastName,
      firstName,
      phoneNumber,
      bio,
      practiceYears,
      userId,
      locationId,
      serviceIds // Optional: Array of service IDs if you assign services on creation
    } = req.body;

    if (!lastName || !firstName || !userId || !locationId || practiceYears === undefined) {
      return res.status(400).json({ message: 'Missing mandatory doctor profile fields.' });
    }

    // Build the data object
    const doctorData = {
      lastName,
      firstName,
      phoneNumber,
      bio,
      practiceYears: parseInt(practiceYears),
      userId: parseInt(userId),
      locationId: parseInt(locationId),
    };

    // If an array of serviceIds is provided, connect them in the many-to-many relationship
    if (serviceIds && Array.isArray(serviceIds)) {
      doctorData.services = {
        connect: serviceIds.map(id => ({ id: parseInt(id) }))
      };
    }

    const newDoctor = await prisma.doctor.create({
      data: doctorData,
      include: { services: true }
    });

    res.status(201).json(newDoctor);
  } catch (error) {
    console.error('Error creating doctor:', error);
    if (error.code === 'P2002') {
      return res.status(400).json({ message: 'A doctor profile already exists with this User ID.' });
    }
    res.status(500).json({ message: 'Failed to create new doctor.' });
  }
});

// PUT /doctors/:id - Update a doctor
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid doctor ID format.' });
    }

    const updateData = { ...req.body };

    // Format integer fields if they are included in the update payload
    if (updateData.practiceYears !== undefined) updateData.practiceYears = parseInt(updateData.practiceYears);
    if (updateData.userId !== undefined) updateData.userId = parseInt(updateData.userId);
    if (updateData.locationId !== undefined) updateData.locationId = parseInt(updateData.locationId);

    // Handle many-to-many service relationship updates
    if (updateData.serviceIds && Array.isArray(updateData.serviceIds)) {
      updateData.services = {
        set: updateData.serviceIds.map(serviceId => ({ id: parseInt(serviceId) }))
      };
      delete updateData.serviceIds; // Remove the raw array before passing to Prisma
    }

    const updatedDoctor = await prisma.doctor.update({
      where: { id },
      data: updateData,
      include: { services: true }
    });

    res.status(200).json(updatedDoctor);
  } catch (error) {
    console.error(`Error updating doctor ${req.params.id}:`, error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Doctor profile record not found to update.' });
    }
    res.status(500).json({ message: `Failed to update doctor with ID: ${req.params.id}` });
  }
});

// DELETE /doctors/:id - Delete a doctor
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid doctor ID format.' });
    }

    /*
    // Attempt to hard-delete the doctor record
    const deletedDoctor = await prisma.doctor.delete({
      where: { id },
    });

     NOTE ON SOFT DELETION:
      If a doctor has existing Appointments or Schedules, a hard delete will throw a Prisma 
      foreign key constraint error. In a production clinic app, you generally want to soft-delete
      by updating the User status instead:
    */
      const targetDoctor = await prisma.doctor.findUnique({ where: { id } });
      await prisma.user.update({
        where: { id: targetDoctor.userId },
        data: { status: 'DELETED' }
      });
    

    res.status(200).json({ 
      message: 'Doctor deleted successfully.', 
      doctor: deletedDoctor 
    });
  } catch (error) {
    console.error(`Error deleting doctor ${req.params.id}:`, error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Doctor record not found to delete.' });
    }
    // Handle Foreign Key constraint failures (e.g., doctor still has appointments)
    if (error.code === 'P2003') {
      return res.status(409).json({ message: 'Cannot delete doctor: they have existing appointments or schedules attached.' });
    }
    res.status(500).json({ message: `Failed to delete doctor with ID: ${req.params.id}` });
  }
});

export default router;