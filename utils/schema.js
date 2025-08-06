import { boolean } from 'drizzle-orm/gel-core';
import { int, mysqlTable, varchar } from 'drizzle-orm/mysql-core';

export const gradesTable = mysqlTable('grades', {
  id: int('id').primaryKey().autoincrement(), // Auto-increment for ID
  grade: varchar('grade', { length: 255 }).notNull(), // Grade column with a max length of 255
});

export const studentsTable = mysqlTable('students', {
  id: int('id').primaryKey().autoincrement(), // Auto-increment for ID
  name: varchar('name', { length: 20 }).notNull(), // Name column with a max length of 255
  grade: varchar('grade', { length: 10 }).notNull(), // Grade column with a max length of 
  // 255Foreign key to gradesTable
  address: varchar('address', { length: 50 }).notNull(), // Address column with a max length of 255
  contact: varchar('contact', { length: 50 }).notNull(), // Contact column with a max length of 255
});

export const attendancesTable = mysqlTable('attendances', {
  id: int('id',{length:11}).primaryKey().autoincrement(), // Auto-increment for ID
  student_id: int('student_id').notNull(), // Foreign key to studentsTable
  present:boolean('present').default(false), // Boolean column for attendance status
  day:int('day',{length: 11}).notNull(), // Day column with a max length of 255
  date: varchar('date', { length: 20 }).notNull(), // Date column with a max length of 255
});
