import express from 'express';
import authRoutes from './authRoutes.js';
import gradeRoutes from './gradeRoutes.js';
import employeeRoutes from './employeeRoutes.js';
import rosterRoutes from './rosterRoutes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/grades', gradeRoutes);
router.use('/employees', employeeRoutes);
router.use('/rosters', rosterRoutes);

export default router;
