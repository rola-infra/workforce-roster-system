import { COL_SL, COL_EMPLOYEE_ID } from './constants.js';
import { readCellText, readCellNumber } from './readCellText.js';

export const extractSheetData = (worksheet) => {
  const employeeRows = [];
  const labelRows = [];

  worksheet.eachRow((row, rowNumber) => {
    const sl = readCellNumber(row.getCell(COL_SL));

    if (sl !== null) {
      employeeRows.push({
        rowNumber,
        sl,
        employeeId: readCellText(row.getCell(COL_EMPLOYEE_ID)),
        row,
      });
    } else {
      labelRows.push({
        rowNumber,
        text: readCellText(row.getCell(COL_SL)),
      });
    }
  });

  return { employeeRows, labelRows };
};
