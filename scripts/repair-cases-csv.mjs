import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const csvPath = path.join(process.cwd(), "data", "ax-cases.csv");
const rows = parseCsv(readFileSync(csvPath, "utf8"));
const repaired = rows.map((row, index) => {
  if (index < 2 || row.length === 15) return row;
  return repairDataRow(row);
});

writeFileSync(csvPath, `${repaired.map(formatCsvRow).join("\r\n")}\r\n`, "utf8");

function repairDataRow(row) {
  const keywordIndex = row.findIndex((cell) => cell.trim().startsWith("#"));
  if (keywordIndex < 1) return row;

  const title = row.slice(0, keywordIndex).join(",");
  const fixedPrefix = [
    title,
    row[keywordIndex],
    row[keywordIndex + 1],
    row[keywordIndex + 2],
    row[keywordIndex + 3],
    row[keywordIndex + 4],
    row[keywordIndex + 5],
    row[keywordIndex + 6],
  ];
  const rest = row.slice(keywordIndex + 7);
  const strategyIndex = rest.findIndex((cell) => /^1\.\s/.test(cell.trim()));
  const sourceIndex = rest.findIndex((cell) => /^https?:\/\//i.test(cell.trim()));

  if (strategyIndex < 1 || sourceIndex < 4) return row;

  const task = rest.slice(0, strategyIndex).join(",");
  const strategy = rest[strategyIndex];
  const result = rest[strategyIndex + 1] ?? "";
  const insight = rest[strategyIndex + 2] ?? "";
  const tools = rest.slice(strategyIndex + 3, sourceIndex).join(",");
  const sourceLink1 = rest[sourceIndex] ?? "";
  const sourceLink2 = rest[sourceIndex + 1] ?? "";

  return [
    ...fixedPrefix,
    task,
    strategy,
    result,
    insight,
    tools,
    sourceLink1,
    sourceLink2,
  ];
}

function formatCsvRow(row) {
  return row.map(formatCsvCell).join(",");
}

function formatCsvCell(value) {
  const cell = String(value ?? "").trim();
  if (/[",\r\n]/.test(cell)) return `"${cell.replace(/"/g, '""')}"`;
  return cell;
}

function parseCsv(value) {
  const parsedRows = [];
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
      parsedRows.push(currentRow);
      currentRow = [];
      currentCell = "";
      continue;
    }

    currentCell += char;
  }

  if (currentCell || currentRow.length > 0) {
    currentRow.push(currentCell);
    parsedRows.push(currentRow);
  }

  return parsedRows;
}
