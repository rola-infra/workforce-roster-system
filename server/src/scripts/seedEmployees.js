import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Employee from '../models/Employee.js';
import Grade from '../models/Grade.js';

dotenv.config({ path: './src/config/.env' });

const GRADES = ['JGM', 'DGM', 'AGM', 'SM', 'SA', 'M', 'AM', 'JE'];

// [employeeId, name, grade] — from the roster sheet, grades normalised
const PEOPLE = [
  ['10025123', 'Rols', 'JGM'],
  ['10025124', 'Mars', 'JGM'],
  ['10025125', 'Kals', 'DGM'],
  ['10025126', 'Nair', 'DGM'],
  ['10025127', 'Priya', 'AGM'],
  ['10025128', 'Arun', 'SM'],
  ['10025129', 'Mani', 'SA'],
  ['10025130', 'Raju', 'M'],
  ['10025131', 'Dinesh', 'M'],
  ['10025132', 'Ganesh', 'M'],
  ['10025133', 'Deva', 'JE'],
  ['10025134', 'Asha', 'JE'],
  ['10025135', 'Munni C', 'SM'],
  ['10025136', 'Juna', 'AGM'],
  ['10025137', 'Sree', 'M'],
  ['10025138', 'Gani', 'M'],
  ['10025139', 'Max', 'AM'],
  ['10025140', 'Jessy', 'M'],
  ['10025141', 'Cams', 'AM'],
  ['10025142', 'Deep', 'JE'],
  ['10025143', 'Unni', 'JE'],
  ['10025144', 'Muddy', 'M'],
  ['10025145', 'Anwar', 'AGM'],
  ['10025146', 'Lammy', 'M'],
  ['10025147', 'Kanesh', 'AM'],
  ['10025148', 'Blames', 'JE'],
  ['10025149', 'Hercs', 'JE'],
  ['10025150', 'Dams', 'JE'],
  ['10025151', 'Penuu', 'JE'],
  ['10025152', 'Pinny', 'JE'],
];

const SEED_PASSWORD = 'password123';

const run = async () => {
  await connectDB();

  try {
    await Grade.deleteMany({});
    await Grade.insertMany(GRADES.map((gradeCode) => ({ gradeCode })));

    await Employee.deleteMany({});

    // create(), not insertMany() — insertMany skips the pre('save') hook,
    // which is what hashes passwordHash. Plain password goes in; hook hashes it.
    await Employee.create(
      PEOPLE.map(([employeeId, name, grade]) => ({
        employeeId,
        name,
        grade,
        email: `emp${employeeId}@example.com`,
        passwordHash: SEED_PASSWORD,
        emailVerified: true,
      })),
    );

    console.log(
      `Seeded ${GRADES.length} grades and ${PEOPLE.length} employees.`,
    );
    console.log(`Employee IDs ${PEOPLE[0][0]} … ${PEOPLE.at(-1)[0]}`);
    console.log(`All passwords: ${SEED_PASSWORD}`);
  } catch (err) {
    console.error('Failed to seed employees:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

run();
