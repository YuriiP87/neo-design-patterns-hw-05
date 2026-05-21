import { ReportAdapter } from './ReportAdapter';
import { JsonReportAdapter } from './JsonReportAdapter';
import { CsvReportAdapter } from './CsvReportAdapter';
import { XmlReportAdapter } from './XmlReportAdapter';
import { AnalyzerFacade } from './AnalyzerFacade';
import * as fs from 'fs';
import * as path from 'path';

export class ReportManager {
  private format: string;

  constructor(format: string) {
    this.format = format.toLowerCase();
  }

  private createAdapter(): ReportAdapter {
    switch (this.format) {
      case 'json':
        return new JsonReportAdapter();
      case 'csv':
        return new CsvReportAdapter();
      case 'xml':
        return new XmlReportAdapter();
      default:
        throw new Error(`Unsupported format: ${this.format}`);
    }
  }

  generateReport(targetPath: string): void {
    try {
      if (!fs.existsSync(targetPath)) {
        throw new Error(`Directory does not exist: ${targetPath}`);
      }

      if (!fs.statSync(targetPath).isDirectory()) {
        throw new Error(`Path is not a directory: ${targetPath}`);
      }

      const adapter = this.createAdapter();
      const facade = new AnalyzerFacade(adapter);
      const report = facade.generateReport(targetPath);

      const reportsDir = path.join(process.cwd(), 'reports');

      if (!fs.existsSync(reportsDir)) {
        fs.mkdirSync(reportsDir);
      }

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const fileName = `report-${timestamp}.${this.format}`;
      const filePath = path.join(reportsDir, fileName);

      fs.writeFileSync(filePath, report, 'utf-8');

      console.log(`Report generated successfully: ${filePath}`);
    } catch (error) {
      if (error instanceof Error) {
        console.error(`Error: ${error.message}`);
      } else {
        console.error('Unknown error occurred');
      }
    }
  }
}