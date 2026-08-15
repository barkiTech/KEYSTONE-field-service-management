import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

import type { StatusChartDatum } from "../../components/Reports/StatusChart";
import type { EngineerChartDatum } from "../../components/Reports/EngineerChart";

export interface ReportFilterLabels {
  status: string;
  priority: string;
  engineer: string;
  customer: string;
}

export interface ReportKpis {
  workOrders: number;
  completed: number;
  pending: number;
  engineers: number;
  customers: number;
  sites: number;
}

export interface ReportWorkOrderRow {
  id: number;
  title: string;
  customerName: string;
  siteName: string;
  engineerName: string;
  priority: string;
  status: string;
}

export interface ReportExportInput {
  generatedAt: Date;
  filters: ReportFilterLabels;
  kpis: ReportKpis;
  statusBreakdown: StatusChartDatum[];
  engineerBreakdown: EngineerChartDatum[];
  workOrders: ReportWorkOrderRow[];
}

function formatTimestamp(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day}-${hours}${minutes}`;
}

function buildFilterSummary(filters: ReportFilterLabels) {
  return `Status: ${filters.status} | Priority: ${filters.priority} | Engineer: ${filters.engineer} | Customer: ${filters.customer}`;
}

export function exportReportPdf(input: ReportExportInput) {
  const doc = new jsPDF();
  const generatedLabel = input.generatedAt.toLocaleString();

  doc.setFontSize(18);
  doc.text("Reports & Analytics", 14, 20);

  doc.setFontSize(10);
  doc.text(`Generated: ${generatedLabel}`, 14, 28);
  doc.text(buildFilterSummary(input.filters), 14, 34);

  autoTable(doc, {
    startY: 42,
    head: [["Metric", "Value"]],
    body: [
      ["Work Orders", String(input.kpis.workOrders)],
      ["COMPLETED", String(input.kpis.completed)],
      ["NEW", String(input.kpis.pending)],
      ["Engineers", String(input.kpis.engineers)],
      ["Customers", String(input.kpis.customers)],
      ["Sites", String(input.kpis.sites)],
    ],
  });

  const statusTableStartY =
    (doc as jsPDF & { lastAutoTable?: { finalY: number } })
      .lastAutoTable?.finalY ?? 42;

  autoTable(doc, {
    startY: statusTableStartY + 8,
    head: [["Status", "Count"]],
    body: input.statusBreakdown.map((item) => [
      item.name,
      String(item.value),
    ]),
  });

  const engineerTableStartY =
    (doc as jsPDF & { lastAutoTable?: { finalY: number } })
      .lastAutoTable?.finalY ?? statusTableStartY + 8;

  autoTable(doc, {
    startY: engineerTableStartY + 8,
    head: [["Engineer", "Work Order Count"]],
    body: input.engineerBreakdown.map((item) => [
      item.engineer,
      String(item.count),
    ]),
  });

  doc.save(`reports-${formatTimestamp(input.generatedAt)}.pdf`);
}

export function exportReportExcel(input: ReportExportInput) {
  const generatedLabel = input.generatedAt.toLocaleString();
  const filterSummary = buildFilterSummary(input.filters);

  const summarySheet = XLSX.utils.aoa_to_sheet([
    ["Reports & Analytics"],
    ["Generated", generatedLabel],
    ["Filters", filterSummary],
    [],
    ["Metric", "Value"],
    ["Work Orders", input.kpis.workOrders],
    ["COMPLETED", input.kpis.completed],
    ["NEW", input.kpis.pending],
    ["Engineers", input.kpis.engineers],
    ["Customers", input.kpis.customers],
    ["Sites", input.kpis.sites],
    [],
    ["Status", "Count"],
    ...input.statusBreakdown.map((item) => [
      item.name,
      item.value,
    ]),
  ]);

  const workOrdersSheet = XLSX.utils.json_to_sheet(
    input.workOrders.map((item) => ({
      ID: item.id,
      Title: item.title,
      Customer: item.customerName,
      Site: item.siteName,
      Engineer: item.engineerName,
      Priority: item.priority,
      Status: item.status,
    }))
  );

  const engineerSummarySheet = XLSX.utils.json_to_sheet(
    input.engineerBreakdown.map((item) => ({
      Engineer: item.engineer,
      "Work Order Count": item.count,
    }))
  );

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, summarySheet, "Summary");
  XLSX.utils.book_append_sheet(
    workbook,
    workOrdersSheet,
    "Work Orders"
  );
  XLSX.utils.book_append_sheet(
    workbook,
    engineerSummarySheet,
    "Engineer Summary"
  );

  XLSX.writeFile(
    workbook,
    `reports-${formatTimestamp(input.generatedAt)}.xlsx`
  );
}
