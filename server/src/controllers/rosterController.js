import ExcelJS from 'exceljs'; // add this import at the top
import Roster from '../models/Roster.js';
import AppError from '../utils/AppError.js';
import sendResponse from '../utils/sendResponse.js';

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

  const roster = await Roster.create({
    periodStart,
    periodEnd,
    uploadedBy: req.user._id,
    sourceFileName: req.file.originalname,
  });

  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(req.file.buffer);
  const worksheet = workbook.worksheets[0];

  const employeeRows = [];
  let labelRowCount = 0;

  worksheet.eachRow((row, rowNumber) => {
    const slValue = row.getCell('A').value;

    if (typeof slValue === 'number') {
      employeeRows.push({ rowNumber, sl: slValue });
    } else {
      labelRowCount++;
    }
  });

  sendResponse(res, 201, {
    rosterId: roster._id,
    periodStart: roster.periodStart,
    periodEnd: roster.periodEnd,
    status: roster.status,
    employeeRowCount: employeeRows.length,
    labelRowCount,
  });
};
