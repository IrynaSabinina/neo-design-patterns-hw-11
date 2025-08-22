import * as fs from "fs/promises";
import * as path from "path";

export class AccessLogWriter {
  private records: any[] = [];
  private outputPath = path.join(
    __dirname,
    "..",
    "..",
    "output",
    "access_logs.json"
  );

  write(record: any) {
    this.records.push(record);
  }

  async finalize() {
    if (this.records.length === 0) return;

    // Створюємо директорію, якщо не існує
    await fs.mkdir(path.dirname(this.outputPath), { recursive: true });

    await fs.writeFile(
      this.outputPath,
      JSON.stringify(this.records, null, 2),
      "utf-8"
    );
  }
}
