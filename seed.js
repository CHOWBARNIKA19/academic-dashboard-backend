require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Student = require('./models/Student');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Student.deleteMany({});

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = new User({
      name: 'Dr. Admin',
      email: 'admin@university.edu',
      password: adminPassword,
      role: 'admin'
    });
    await admin.save();

    // Create teacher user
    const teacherPassword = await bcrypt.hash('teacher123', 10);
    const teacher = new User({
      name: 'Prof. Sharma',
      email: 'teacher@university.edu',
      password: teacherPassword,
      role: 'teacher'
    });
    await teacher.save();

    // Create sample students
    const students = [
      {
        name: 'Alice Johnson',
        rollNo: 'CS001',
        department: 'CSE',
        year: 3,
        attendance: 85,
        cgpa: 8.5,
        projects: 5,
        competitions: 2,
        academicGrowth: [
          { sem: '1', gpa: 8.0 },
          { sem: '2', gpa: 8.2 },
          { sem: '3', gpa: 8.5 },
          { sem: '4', gpa: 8.7 },
          { sem: '5', gpa: 8.5 }
        ],
        projectGrowth: [
          { month: 'Jan', projects: 1, competitions: 0 },
          { month: 'Feb', projects: 2, competitions: 1 },
          { month: 'Mar', projects: 3, competitions: 1 },
          { month: 'Apr', projects: 4, competitions: 2 },
          { month: 'May', projects: 5, competitions: 2 }
        ]
      },
      {
        name: 'Bob Smith',
        rollNo: 'CS002',
        department: 'CSE',
        year: 3,
        attendance: 78,
        cgpa: 7.8,
        projects: 3,
        competitions: 1,
        academicGrowth: [
          { sem: '1', gpa: 7.5 },
          { sem: '2', gpa: 7.6 },
          { sem: '3', gpa: 7.8 },
          { sem: '4', gpa: 7.9 },
          { sem: '5', gpa: 7.8 }
        ],
        projectGrowth: [
          { month: 'Jan', projects: 0, competitions: 0 },
          { month: 'Feb', projects: 1, competitions: 0 },
          { month: 'Mar', projects: 2, competitions: 1 },
          { month: 'Apr', projects: 3, competitions: 1 },
          { month: 'May', projects: 3, competitions: 1 }
        ]
      }
    ];

    for (const studentData of students) {
      const student = new Student(studentData);
      await student.save();

      const studentPassword = await bcrypt.hash(studentData.rollNo.toLowerCase(), 10);
      const user = new User({
        name: studentData.name,
        email: `${studentData.rollNo.toLowerCase()}@university.edu`,
        password: studentPassword,
        role: 'student',
        studentDataId: student._id
      });
      await user.save();
    }

    console.log('Data seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

connectDB().then(seedData);