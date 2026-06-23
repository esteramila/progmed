import express from 'express';
import prisma from '../prismaClient.js'; // Ensure this points to your actual Prisma client instance

const router = express.Router();

// GET /appointments - Fetch all appointments
router.get('/', async (req, res) => {
  try {
    const appointments = await prisma.appointment.findMany({
      include: {
        doctor: true,
        patient: true,
        service: true,
        // payment: true // Uncomment if you want payment details included
      },
    });
    res.status(200).json(appointments);
  } catch (error) {
    console.error('Error fetching appointments:', error);
    res.status(500).json({ error: 'Failed to fetch appointments list.' });
  }
});

// GET /appointments/:id - Fetch a single appointment
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const appointment = await prisma.appointment.findUnique({
      where: { id },
      include: {
        doctor: true,
        patient: true,
        service: true,
      },
    });

    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found.' });
    }
    res.status(200).json(appointment);
  } catch (error) {
    console.error(`Error fetching appointment ${req.params.id}:`, error);
    res.status(500).json({ error: `Failed to fetch appointment with ID: ${req.params.id}` });
  }
});

// POST /appointments - Create a new appointment
router.post('/', async (req, res) => {
  try {
    const {
      doctorId,
      patientId,
      serviceId,
      appointmentDate,
      startTime,
      endTime,
      notes,
    } = req.body;

    const newAppointment = await prisma.appointment.create({
      data: {
        doctorId,
        patientId,
        serviceId,
        // Prisma requires valid Date objects for DateTime fields
        appointmentDate: new Date(appointmentDate),
        startTime: new Date(startTime), 
        endTime: new Date(endTime),
        notes,
        // status defaults to 'SCHEDULED' per your schema
      },
    });
    
    res.status(201).json(newAppointment);
  } catch (error) {
    console.error('Error creating appointment:', error);
    res.status(500).json({ error: 'Failed to create a new appointment.' });
  }
});

// PUT /appointments/:id - Update an appointment
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updateData = req.body;

    // Convert string dates from the frontend payload back into Date objects if they are being updated
    if (updateData.appointmentDate) updateData.appointmentDate = new Date(updateData.appointmentDate);
    if (updateData.startTime) updateData.startTime = new Date(updateData.startTime);
    if (updateData.endTime) updateData.endTime = new Date(updateData.endTime);

    const updatedAppointment = await prisma.appointment.update({
      where: { id },
      data: updateData,
    });
    
    res.status(200).json(updatedAppointment);
  } catch (error) {
    console.error(`Error updating appointment ${req.params.id}:`, error);
    res.status(500).json({ error: `Failed to update appointment with ID: ${req.params.id}` });
  }
});

// DELETE /appointments/:id - Cancel an appointment
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    // Option 1: Hard Delete (Removes the record entirely)
    /*
    await prisma.appointment.delete({
      where: { id },
    });
    */

    // Option 2: Soft Delete / Status Update (Recommended for medical/scheduling apps)
    // Since you have an AppointmentStatus enum with 'CANCELED', updating the status 
    // is usually safer than a hard DB delete to preserve historical records.
    const canceledAppointment = await prisma.appointment.update({
      where: { id },
      data: { status: 'CANCELED' },
    });

    res.status(200).json({ 
      message: 'Appointment canceled successfully.', 
      appointment: canceledAppointment 
    });
  } catch (error) {
    console.error(`Error canceling appointment ${req.params.id}:`, error);
    res.status(500).json({ error: `Failed to cancel appointment with ID: ${req.params.id}` });
  }
});

export default router;