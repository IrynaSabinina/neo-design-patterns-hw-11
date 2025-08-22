import * as fs from "fs/promises";
import * as path from "path";

export class TransactionWriter {
  private records: any[] = [];
  private outputPath = path.join(
    __dirname,
    "..",
    "..",
    "output",
    "transactions.csv"
  );

  write(record: any) {
    this.records.push(record);
  }

  async finalize() {
    if (this.records.length === 0) return;

    await fs.mkdir(path.dirname(this.outputPath), { recursive: true });

    const header = "timestamp,amount,currency\n";
    const rows = this.records
      .map((r) => `${r.timestamp},${r.amount},${r.currency}`)
      .join("\n");

    await fs.writeFile(this.outputPath, header + rows, "utf-8");
  }
}
