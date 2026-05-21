# HW05 - File System Analyzer

## Description

Console utility for analyzing file system directories.

The application:

- scans directories recursively
- counts files and nested folders
- calculates total file size
- collects file extension statistics
- generates reports in:
  - JSON
  - CSV
  - XML

## Design Patterns

- Facade
- Adapter

## Main Components

- ReportManager — high-level facade
- AnalyzerFacade — low-level facade
- DirectoryAnalyzer — file system analyzer
- ReportAdapters — report format adapters
