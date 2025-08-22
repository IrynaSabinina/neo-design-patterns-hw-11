import * as fs from "fs/promises";
import * as path from "path";

export class ErrorLogWriter {
  private records: any[] = [];
  private outputPath = path.join(
    __dirname,
    "..",
    "..",
    "output",
    "errors.jsonl"
  );

  write(record: any) {
    this.records.push(record);
  }

  async finalize() {
    if (this.records.length === 0) return;

    await fs.mkdir(path.dirname(this.outputPath), { recursive: true });

    const lines = this.records.map((r) => JSON.stringify(r)).join("\n");
    await fs.writeFile(this.outputPath, lines + "\n", "utf-8");
  }
}
