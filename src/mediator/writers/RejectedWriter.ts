import * as fs from "fs/promises";
import * as path from "path";

export class RejectedWriter {
  private records: { record: any; error: string }[] = [];
  private outputPath = path.join(
    __dirname,
    "..",
    "..",
    "output",
    "rejected.jsonl"
  );

  write(entry: { record: any; error: string }) {
    this.records.push(entry);
  }

  async finalize() {
    if (this.records.length === 0) return;

    await fs.mkdir(path.dirname(this.outputPath), { recursive: true });

    const lines = this.records.map((r) => JSON.stringify(r)).join("\n");
    await fs.writeFile(this.outputPath, lines + "\n", "utf-8");
  }
}
