import ExcelJS from 'exceljs';
import AppError from '../../utils/AppError.js';

export const readWorkbook = async (buffer) => {
  const workbook = new ExcelJS.Workbook();

  try {
    await workbook.xlsx.load(buffer);
  } catch {
    throw new AppError(
      'Could not read the uploaded file. Make sure it is a valid .xlsx file.',
      400,
    );
  }

  const worksheet = workbook.worksheets[0];

  if (!worksheet) {
    throw new AppError('The uploaded file contains no worksheets.', 400);
  }

  return worksheet;
};
