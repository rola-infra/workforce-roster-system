import mongoose from 'mongoose';
import Roster from '../models/Roster.js';
import AppError from '../utils/AppError.js';
import sendResponse from '../utils/sendResponse.js';
import { readWorkbook } from '../services/rosterImport/readWorkbook.js';
import { extractSheetData } from '../services/rosterImport/extractSheetData.js';
import {
  getDayCount,
  validateDateColumns,
} from '../services/rosterImport/validateDateColumns.js';
import { validateEmployeeIds } from '../services/rosterImport/validateEmployeeIds.js';
import { buildDuties } from '../services/rosterImport/buildDuties.js';
import { persistImport } from '../services/rosterImport/persistImport.js';

export const uploadRoster = async (req, res, next) => {
  const { periodStart, periodEnd } = req.body;

  if (!req.file) {
    return next(new AppError('Excel file is required.', 400));
  }

  const existingActive = await Roster.findOne({
    periodStart,
    periodEnd,
    status: 'active',
  });

  if (existingActive) {
    return next(
      new AppError(
        'An active roster already exists for this period. Delete it first before uploading a replacement.',
        400,
      ),
    );
  }

  // ---- parse + validate: nothing is written to the DB in this block ----

  const worksheet = await readWorkbook(req.file.buffer);

  const { employeeRows } = extractSheetData(worksheet);

  const dayCount = getDayCount(periodStart, periodEnd);
  validateDateColumns(employeeRows, dayCount);

  const { validRows, rejectedRows } = await validateEmployeeIds(employeeRows);

  const rosterId = new mongoose.Types.ObjectId();
  const duties = buildDuties(validRows, periodStart, dayCount, rosterId);

  // ---- single write point ----

  const roster = await persistImport({
    rosterDoc: {
      _id: rosterId,
      periodStart,
      periodEnd,
      uploadedBy: req.user._id,
      sourceFileName: req.file.originalname,
    },
    duties,
    actorId: req.user._id.toString(),
  });

  sendResponse(res, 201, {
    rosterId: roster._id,
    periodStart: roster.periodStart,
    periodEnd: roster.periodEnd,
    status: roster.status,
    importedRowCount: validRows.length,
    rejectedRows,
  });
};
