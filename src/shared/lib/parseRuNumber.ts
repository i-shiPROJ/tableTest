export const parseRuNumber = (input: string) => {
  if (!input) return null;
  // убрать пробелы и неразрывные пробелы
  let stringnum = input.replace(/\u00A0/g, ' ').replace(/\s+/g, '');
  const hasComma = stringnum.includes(',');
  const hasDot = stringnum.includes('.');

  if (hasComma && hasDot) {
    // формат типа 1.234,56 → убрать точки (тысячи), запятую заменить на точку
    stringnum = stringnum.replace(/\./g, '').replace(',', '.');
  } else if (hasComma) {
    // формат 1234,56 → запятая как десятичный
    stringnum = stringnum.replace(',', '.');
  }

  const num = Number(stringnum);
  return Number.isFinite(num) ? num : null;
};