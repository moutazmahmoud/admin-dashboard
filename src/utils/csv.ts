import { saveAs } from "file-saver";

/** Download rows as a UTF-8 CSV that opens correctly in Excel (incl. Arabic). */
export function downloadCSV(filename: string, header: string[], rows: (string | number)[][]) {
  const esc = (v: string | number) => {
    const s = String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const body = [header, ...rows].map((r) => r.map(esc).join(",")).join("\n");
  saveAs(new Blob(["﻿" + body], { type: "text/csv;charset=utf-8" }), filename);
}
