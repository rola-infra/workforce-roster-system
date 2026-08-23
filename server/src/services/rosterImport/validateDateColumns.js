import AppError from '../../utils/AppError.js';
import { COL_FIRST_DATE } from './constants.js';
import { readCellText } from './readCellText.js';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export const getDayCount = (periodStart, periodEnd) => {
  const diff = periodEnd.getTime() - periodStart.getTime();
  return Math.round(diff / MS_PER_DAY) + 1;
};

export const validateDateColumns = (employeeRows, dayCount) => {
  const lastDateCol = COL_FIRST_DATE + dayCount - 1;

  const hasDataBeyond = employeeRows.some(
    (entry) => readCellText(entry.row.getCell(lastDateCol + 1)) !== null,
  );

  if (hasDataBeyond) {
    throw new AppError(
      `The uploaded file has more date columns than the selected period (${dayCount} days). Please check the period dates or the file.`,
      400,
    );
  }

  const lastColumnHasData = employeeRows.some(
    (entry) => readCellText(entry.row.getCell(lastDateCol)) !== null,
  );

  if (!lastColumnHasData) {
    throw new AppError(
      `The uploaded file has fewer date columns than the selected period (${dayCount} days). Please check the period dates or the file.`,
      400,
    );
  }
};
