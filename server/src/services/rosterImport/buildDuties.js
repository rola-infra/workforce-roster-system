import { COL_FIRST_DATE } from './constants.js';
import { readCellText } from './readCellText.js';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export const buildDuties = (validRows, periodStart, dayCount, rosterId) => {
  const duties = [];

  validRows.forEach((entry) => {
    for (let i = 0; i < dayCount; i += 1) {
      const dutyText = readCellText(entry.row.getCell(COL_FIRST_DATE + i));

      if (dutyText === null) continue;

      duties.push({
        employeeId: entry.employeeId,
        rosterId,
        date: new Date(periodStart.getTime() + i * MS_PER_DAY),
        dutyText,
      });
    }
  });

  return duties;
};
