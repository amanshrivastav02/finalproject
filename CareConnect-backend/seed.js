const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

// Import Models
const Doctor = require("./src/models/Doctor");
const User = require("./src/models/User");
const Appointment = require("./src/models/Appointment");

// Sample Doctors Data
const doctorsData = [
  {
    fullname: "Dr. Rajesh Kumar",
    email: "rajesh.kumar@careconnect.com",
    password: "doctor123",
    phone: "9876543210",
    gender: "Male",
    DOB: "1985-05-15",
    age: 39,
    experience: "12 years",
    description: "Board-certified cardiologist with 12 years of experience in treating heart diseases",
    licenseNumber: "MED/2012/00452",
    specialization: ["Cardiology"],
    subspecialization: ["Interventional Cardiology"],
    degrees: ["MBBS", "MD Cardiology"],
    certification: ["Cardiology Board Certified"],
    educationHistory: ["Delhi Medical College", "AIIMS Delhi"],
    fee: 500,
    emergencyFee: 1000,
    location: "123 MG Road, Bangalore",
    city: "Bangalore",
    profileImage: "https://via.placeholder.com/150?text=Dr+Rajesh",
    languagesSpoken: ["English", "Hindi"],
    rating: 4.8,
    isApproved: true,
    isVerified: true,
  },
  {
    fullname: "Dr. Priya Sharma",
    email: "priya.sharma@careconnect.com",
    password: "doctor123",
    phone: "9876543211",
    gender: "Female",
    DOB: "1990-08-20",
    age: 34,
    experience: "8 years",
    description: "Expert in skin care and cosmetic dermatology with 8 years of practice",
    licenseNumber: "MED/2015/01256",
    specialization: ["Dermatology"],
    subspecialization: ["Cosmetic Dermatology"],
    degrees: ["MBBS", "MD Dermatology"],
    certification: ["Dermatology Board Certified"],
    educationHistory: ["Mumbai Medical College", "King George Medical University"],
    fee: 400,
    emergencyFee: 800,
    location: "456 Residency Road, Bangalore",
    city: "Bangalore",
    profileImage: "https://via.placeholder.com/150?text=Dr+Priya",
    languagesSpoken: ["English", "Hindi", "Marathi"],
    rating: 4.6,
    isApproved: true,
    isVerified: true,
  },
  {
    fullname: "Dr. Amit Patel",
    email: "amit.patel@careconnect.com",
    password: "doctor123",
    phone: "9876543212",
    gender: "Male",
    DOB: "1988-03-10",
    age: 36,
    experience: "10 years",
    description: "Experienced orthopedic surgeon specializing in joint replacement and sports injuries",
    licenseNumber: "MED/2013/00789",
    specialization: ["Orthopedics"],
    subspecialization: ["Joint Replacement", "Sports Medicine"],
    degrees: ["MBBS", "MS Orthopedics"],
    certification: ["Orthopedic Surgery Board Certified"],
    educationHistory: ["Gujarat Medical College"],
    fee: 550,
    emergencyFee: 1200,
    location: "789 Brigade Road, Bangalore",
    city: "Bangalore",
    profileImage: "https://via.placeholder.com/150?text=Dr+Amit",
    languagesSpoken: ["English", "Hindi", "Gujarati"],
    rating: 4.7,
    isApproved: true,
    isVerified: true,
  },
  {
    fullname: "Dr. Neha Singh",
    email: "neha.singh@careconnect.com",
    password: "doctor123",
    phone: "9876543213",
    gender: "Female",
    DOB: "1992-11-25",
    age: 32,
    experience: "6 years",
    description: "Gynecologist and obstetrician with special focus on women's health",
    licenseNumber: "MED/2017/02145",
    specialization: ["Gynecology"],
    subspecialization: ["Obstetrics"],
    degrees: ["MBBS", "MD OB-GYN"],
    certification: ["Obstetrics & Gynecology Board Certified"],
    educationHistory: ["Lucknow Medical College"],
    fee: 450,
    emergencyFee: 900,
    location: "321 Indiranagar, Bangalore",
    city: "Bangalore",
    profileImage: "https://via.placeholder.com/150?text=Dr+Neha",
    languagesSpoken: ["English", "Hindi"],
    rating: 4.9,
    isApproved: true,
    isVerified: true,
  },
  {
    fullname: "Dr. Vikram Desai",
    email: "vikram.desai@careconnect.com",
    password: "doctor123",
    phone: "9876543214",
    gender: "Male",
    DOB: "1987-07-08",
    age: 37,
    experience: "11 years",
    description: "Neurologist with expertise in migraine and neurological disorders",
    licenseNumber: "MED/2012/03256",
    specialization: ["Neurology"],
    subspecialization: ["Headache Medicine"],
    degrees: ["MBBS", "MD Neurology", "DM"],
    certification: ["Neurology Board Certified"],
    educationHistory: ["Bangalore Medical College"],
    fee: 600,
    emergencyFee: 1500,
    location: "654 Whitefield, Bangalore",
    city: "Bangalore",
    profileImage: "https://via.placeholder.com/150?text=Dr+Vikram",
    languagesSpoken: ["English", "Hindi", "Marathi"],
    rating: 4.8,
    isApproved: true,
    isVerified: true,
  },
];

// Sample Users Data
const usersData = [
  {
    fullname: "Vikash Chaturvedi",
    email: "vikash.user@careconnect.com",
    password: "user123",
    phone: "9999888877",
    gender: "Male",
    DOB: "1995-06-12",
    age: 29,
    city: "Bangalore",
    image: "https://via.placeholder.com/150?text=Vikash",
    isVerified: true,
  },
  {
    fullname: "Anjali Verma",
    email: "anjali.user@careconnect.com",
    password: "user123",
    phone: "9999888876",
    gender: "Female",
    DOB: "1998-09-23",
    age: 26,
    city: "Bangalore",
    image: "https://via.placeholder.com/150?text=Anjali",
    isVerified: true,
  },
  {
    fullname: "Rajesh Gupta",
    email: "rajesh.user@careconnect.com",
    password: "user123",
    phone: "9999888875",
    gender: "Male",
    DOB: "1992-03-15",
    age: 32,
    city: "Bangalore",
    image: "https://via.placeholder.com/150?text=Rajesh",
    isVerified: true,
  },
];

// Function to hash password
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

// Main seed function
const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected Successfully");
    console.log(`📍 Database URI: ${process.env.MONGO_URI}`);

    // Clear existing data
    console.log("\n🗑️  Clearing existing collections...");
    await Doctor.deleteMany({});
    await User.deleteMany({});
    await Appointment.deleteMany({});
    console.log("✅ Collections cleared");

    // Hash doctor passwords
    console.log("\n🔒 Hashing doctor passwords...");
    const hashedDoctors = await Promise.all(
      doctorsData.map(async (doctor) => ({
        ...doctor,
        password: await hashPassword(doctor.password),
      }))
    );

    // Seed doctors
    console.log("📝 Seeding doctors...");
    const createdDoctors = await Doctor.insertMany(hashedDoctors);
    console.log(`✅ ${createdDoctors.length} doctors added`);
    createdDoctors.forEach((doc) => {
      console.log(`   • ${doc.fullname} (${doc.specialization[0]})`);
    });

    // Hash user passwords
    console.log("\n🔒 Hashing user passwords...");
    const hashedUsers = await Promise.all(
      usersData.map(async (user) => ({
        ...user,
        password: await hashPassword(user.password),
      }))
    );

    // Seed users
    console.log("📝 Seeding users/patients...");
    const createdUsers = await User.insertMany(hashedUsers);
    console.log(`✅ ${createdUsers.length} users added`);
    createdUsers.forEach((user) => {
      console.log(`   • ${user.fullname} (${user.email})`);
    });

    // Create sample appointments
    console.log("\n📅 Creating sample appointments...");
    const appointmentsData = [
      {
        patient: createdUsers[0]._id,
        doctor: createdDoctors[0]._id,
        date: new Date(Date.now() + 86400000 * 2), // 2 days from now
        slot: "10:00",
        status: "confirmed",
        notes: "Patient came for routine cardiac checkup",
        consultationType: "online",
        isPaid: true,
      },
      {
        patient: createdUsers[1]._id,
        doctor: createdDoctors[1]._id,
        date: new Date(Date.now() + 86400000 * 3), // 3 days from now
        slot: "14:00",
        status: "confirmed",
        notes: "Follow-up for acne treatment",
        consultationType: "offline",
        isPaid: true,
      },
      {
        patient: createdUsers[2]._id,
        doctor: createdDoctors[2]._id,
        date: new Date(Date.now() + 86400000 * 5), // 5 days from now
        slot: "11:00",
        status: "pending",
        notes: "Patient has knee pain",
        consultationType: "online",
        isPaid: false,
      },
    ];

    const createdAppointments = await Appointment.insertMany(appointmentsData);
    console.log(`✅ ${createdAppointments.length} appointments created`);

    // Display summary
    console.log("\n" + "=".repeat(60));
    console.log("🎉 DATABASE SEEDING COMPLETED SUCCESSFULLY 🎉");
    console.log("=".repeat(60));
    console.log(`\n📊 Summary:`);
    console.log(`   • Doctors: ${createdDoctors.length}`);
    console.log(`   • Users/Patients: ${createdUsers.length}`);
    console.log(`   • Appointments: ${createdAppointments.length}`);
    console.log(`\n🔗 Database: ${process.env.MONGO_URI.split("@")[1]}`);
    console.log("\n✨ Your database is now ready with sample data!");

    // Close connection
    await mongoose.connection.close();
    console.log("\n✅ Database connection closed");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
    process.exit(1);
  }
};

// Run seeding
seedDatabase();
