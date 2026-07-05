import { readFileSync } from "node:fs";
import path from "node:path";

const csvPath = path.join(process.cwd(), "data", "ax-cases.csv");
const csv = readFileSync(csvPath, "utf8");
const rows = parseCsv(csv);
const dataRows = rows.slice(2).filter((row) => row[0] && row[2]);
const badRows = dataRows
  .map((row, index) => ({ caseId: `case-${String(index + 1).padStart(3, "0")}`, row }))
  .filter(({ row }) => row.length !== 15);

if (badRows.length > 0) {
  console.error(`Found ${badRows.length} malformed rows:`);
  for (const { caseId, row } of badRows) {
    console.error(`${caseId}: ${row.length} columns: ${row[0]}`);
    console.error(row.map((cell, index) => `${index + 1}: ${cell.slice(0, 80)}`).join("\n"));
  }
  process.exitCode = 1;
} else {
  console.log(`OK: ${dataRows.length} case rows with 15 columns.`);
}

function parseCsv(value) {
  const rows = [];
  let currentRow = [];
  let currentCell = "";
  let inQuotes = false;

  for (let index = 0; index < value.length; index += 1) {
    const char = value[index];
    const nextChar = value[index + 1];

    if (char === '"' && inQuotes && nextChar === '"') {
      currentCell += '"';
      index += 1;
      continue;
    }

    if (char === '"') {
      inQuotes = !inQuotes;
      continue;
    }

    if (char === "," && !inQuotes) {
      currentRow.push(currentCell);
      currentCell = "";
      continue;
    }

    if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && nextChar === "\n") index += 1;
      currentRow.push(currentCell);
      rows.push(currentRow);
      currentRow = [];
      currentCell = "";
      continue;
    }

    currentCell += char;
  }

  if (currentCell || currentRow.length > 0) {
    currentRow.push(currentCell);
    rows.push(currentRow);
  }

  return rows;
}
