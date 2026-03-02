export function formatCellValue(value, column) {
  if (column.type === 'boolean') {
    return value === true ? '\u2713' : value === false ? '\u2717' : ' ';
  }
  return (value || '').toUpperCase().substring(0, column.width).padEnd(column.width);
}

export function formatRow(columns, item) {
  return columns.map(col => formatCellValue(item[col.key], col)).join('');
}

export function buildHeaderString(columns) {
  return columns.map(col => col.header.substring(0, col.width).padEnd(col.width)).join('');
}

export function totalChars(columns) {
  return columns.reduce((sum, col) => sum + col.width, 0);
}

export function nextPageIndex(current, total) {
  if (total <= 1) return 0;
  return (current + 1) % total;
}

export function prevPageIndex(current, total) {
  if (total <= 1) return 0;
  return (current - 1 + total) % total;
}
