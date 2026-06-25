import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // 1. Create Base Dependencies: Locations & Services
  console.log('Creating Locations and Services...');
  const clinicLocation = await prisma.location.create({
    data: { city: 'Bucharest', street: 'Victoriei', buildingNumber: '10A', floor: '1' }
  });

  const patientLocation = await prisma.location.create({
    data: { city: 'Bucharest', street: 'Unirii', buildingNumber: '42' }
  });

  const generalConsult = await prisma.serviceType.create({
    data: { name: 'General Consultation', duration: 30, price: 150.00 }
  });

  const cardioCheckup = await prisma.serviceType.create({
    data: { name: 'Cardiology Checkup', duration: 45, price: 250.00 }
  });

  // 2. Create 4 Doctors
  console.log('Creating 4 Doctors...');
  const doctorsData = [
    { first: 'Gregory', last: 'House', phone: '0700111222', srv: generalConsult.id },
    { first: 'Allison', last: 'Cameron', phone: '0700333444', srv: generalConsult.id },
    { first: 'Robert', last: 'Chase', phone: '0700555666', srv: cardioCheckup.id },
    { first: 'Eric', last: 'Foreman', phone: '0700777888', srv: cardioCheckup.id },
  ];

  const createdDoctors = [];
  for (let i = 0; i < doctorsData.length; i++) {
    const doc = doctorsData[i];
    const user = await prisma.user.create({
      data: {
        email: `doctor${i + 1}@clinic.com`,
        password: 'hashed_password_123', 
        role: 'DOCTOR',
        isEmailVerified: true,
        doctor: {
          create: {
            firstName: doc.first,
            lastName: doc.last,
            phoneNumber: doc.phone,
            practiceYears: 10 + i,
            locationId: clinicLocation.id,
            services: { connect: [{ id: doc.srv }] }
          }
        }
      },
      include: { doctor: true }
    });
    createdDoctors.push(user.doctor);
  }

  // 3. Create 5 Patients
  console.log('Creating 5 Patients...');
  const patientsData = [
    { first: 'John', last: 'Doe', gender: 'MALE', cnp: '1900101123456' },
    { first: 'Jane', last: 'Smith', gender: 'FEMALE', cnp: '2900202123456' },
    { first: 'Michael', last: 'Johnson', gender: 'MALE', cnp: '1850303123456' },
    { first: 'Emily', last: 'Davis', gender: 'FEMALE', cnp: '2880404123456' },
    { first: 'Alex', last: 'Taylor', gender: 'OTHER', cnp: '5950505123456' },
  ];

  const createdPatients = [];
  for (let i = 0; i < patientsData.length; i++) {
    const pat = patientsData[i];
    const user = await prisma.user.create({
      data: {
        email: `patient${i + 1}@email.com`,
        password: 'hashed_password_123',
        role: 'PATIENT',
        patient: {
          create: {
            firstName: pat.first,
            lastName: pat.last,
            phoneNumber: `072200000${i}`,
            birthDate: new Date(`19${pat.cnp.substring(1, 3)}-01-01`), 
            gender: pat.gender,
            cnp: pat.cnp,
            locationId: patientLocation.id
          }
        }
      },
      include: { patient: true }
    });
    createdPatients.push(user.patient);
  }

  // 4. Create 5 Appointments (1 for each patient)
  console.log('Creating 5 Appointments...');
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  for (let i = 0; i < createdPatients.length; i++) {
    const assignedDoctor = createdDoctors[i % createdDoctors.length]; 
    const assignedServiceId = (i % 2 === 0) ? generalConsult.id : cardioCheckup.id;

    const startTime = new Date(tomorrow.setHours(10 + i, 0, 0, 0)); 
    const endTime = new Date(tomorrow.setHours(10 + i, 30, 0, 0)); 

    await prisma.appointment.create({
      data: {
        doctorId: assignedDoctor.id,
        patientId: createdPatients[i].id,
        serviceId: assignedServiceId,
        appointmentDate: startTime,
        startTime: startTime,
        endTime: endTime,
        status: 'SCHEDULED',
        notes: `Initial checkup for ${createdPatients[i].firstName}`
      }
    });
  }

  console.log('✅ Seeding finished successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });