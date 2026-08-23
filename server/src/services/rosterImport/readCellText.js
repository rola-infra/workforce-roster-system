export const readCellText = (cell) => {
  const value = cell?.value;

  if (value === null || value === undefined) return null;

  if (typeof value === 'string') return value.trim() || null;

  if (typeof value === 'number') return String(value);

  if (typeof value === 'object') {
    if (Array.isArray(value.richText)) {
      return (
        value.richText
          .map((part) => part.text)
          .join('')
          .trim() || null
      );
    }
    if (value.result !== undefined) return String(value.result).trim() || null;
    if (value.text !== undefined) return String(value.text).trim() || null;
  }

  return String(value).trim() || null;
};

export const readCellNumber = (cell) => {
  const text = readCellText(cell);

  if (text === null) return null;
  if (!/^\d+$/.test(text)) return null;

  return Number(text);
};
