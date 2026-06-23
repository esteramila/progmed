import express from 'express'
import authRoutes from './routes/authRoutes.js'
import appointmentRoutes from './routes/appointmentRoutes.js'
import doctorRoutes from './routes/doctorRoutes.js'
import patientRoutes from './routes/patientRoutes.js'
import authMiddleware from './middleware/authMiddleware.js'

const app = express()
const PORT = process.env.PORT || 5003

app.use(express.json())

// API routes
app.use('/auth', authRoutes)
app.use('/appointments', authMiddleware, appointmentRoutes)
app.use('/doctors', authMiddleware, doctorRoutes)
app.use('/patients', authMiddleware, patientRoutes)

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})