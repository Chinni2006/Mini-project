import Appointment from '../models/appointment.js';
import User from '../models/user.js';

export const createAppointment = async (req, res) => {
  try {
    const { patient_id, doctor_id, appointment_date, appointment_time, reason, notes } = req.body;

    if (!patient_id || !appointment_date || !appointment_time || !reason) {
      return res.status(400).json({ error: 'Patient ID, date, time, and reason are required' });
    }

    // Get patient and doctor names
    const patient = await User.findById(patient_id);
    const doctor = doctor_id ? await User.findById(doctor_id) : null;

    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    const appointmentData = {
      patient_id,
      patient_name: patient.name,
      doctor_id: doctor_id || null,
      doctor_name: doctor ? doctor.name : 'Any Available Doctor',
      appointment_date,
      appointment_time,
      reason,
      notes: notes || ''
    };

    const appointmentId = await Appointment.create(appointmentData);
    const appointment = await Appointment.findById(appointmentId);

    res.status(201).json({
      message: 'Appointment created successfully',
      appointment
    });
  } catch (error) {
    console.error('Create appointment error:', error);
    res.status(500).json({ error: 'Failed to create appointment' });
  }
};

export const getAppointmentsByPatient = async (req, res) => {
  try {
    const { patientId } = req.params;
    const appointments = await Appointment.findByPatient(patientId);
    res.json({ appointments });
  } catch (error) {
    console.error('Get appointments error:', error);
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
};

export const getAppointmentsByDoctor = async (req, res) => {
  try {
    const { doctorId } = req.params;
    const appointments = await Appointment.findByDoctor(doctorId);
    res.json({ appointments });
  } catch (error) {
    console.error('Get appointments error:', error);
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
};

export const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.findAll();
    res.json({ appointments });
  } catch (error) {
    console.error('Get appointments error:', error);
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
};

export const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['pending', 'confirmed', 'completed', 'cancelled'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    await Appointment.updateStatus(id, status);
    const appointment = await Appointment.findById(id);

    res.json({
      message: 'Appointment status updated',
      appointment
    });
  } catch (error) {
    console.error('Update appointment error:', error);
    res.status(500).json({ error: 'Failed to update appointment' });
  }
};

export const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    await Appointment.delete(id);
    res.json({ message: 'Appointment deleted successfully' });
  } catch (error) {
    console.error('Delete appointment error:', error);
    res.status(500).json({ error: 'Failed to delete appointment' });
  }
};
