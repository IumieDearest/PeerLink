// downloadCsv - a normal function (not a component) that saves a table as a .csv file.
// Excel opens .csv files, so the coordinator's "Export Excel" buttons use this.
//
// Inputs:
//   filename = e.g. 'peerlink-sessions.csv'
//   headers  = the column names, e.g. ['Date', 'Tutee']
//   rows     = a list of lists, e.g. [['Nov 12', 'Mika Santos'], ...]
function escapeCell(value) {
  const text = value === null || value === undefined ? '' : String(value);
  // Cells with commas, quotes or new lines must be wrapped in quotes
  return /[",\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
}

export default function downloadCsv(filename, headers, rows) {
  const lines = [headers, ...rows].map((row) => row.map(escapeCell).join(','));
  // The ﻿ at the start makes Excel read accents and symbols correctly
  const blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
} 