"use client";

import { useState, useRef, useCallback, type DragEvent, type ChangeEvent } from "react";
import Link from "next/link";
import Papa from "papaparse";
import { saveAs } from "file-saver";
import {
  Upload,
  FileText,
  Download,
  CheckCircle,
  Clock,
  ChevronRight,
  Search,
  BarChart3,
  X,
  Loader2,
  User,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

interface SelectedFile {
  name: string;
  size: number;
}

interface ExtractionRow {
  vendor: string;
  date: string;
  invoiceNumber: string;
  amount: string;
  tax: string;
  total: string;
  status: "Extracted";
}

interface HistoryItem {
  id: string;
  fileName: string;
  dateProcessed: string;
  pages: number;
  fieldsExtracted: number;
}

/* -------------------------------------------------------------------------- */
/*  Mock data                                                                 */
/* -------------------------------------------------------------------------- */

const MOCK_EXTRACTIONS: ExtractionRow[] = [
  {
    vendor: "Acme Corp",
    date: "2026-02-28",
    invoiceNumber: "INV-2026-0412",
    amount: "$4,280.00",
    tax: "$342.40",
    total: "$4,622.40",
    status: "Extracted",
  },
  {
    vendor: "TechNova Solutions",
    date: "2026-02-25",
    invoiceNumber: "TN-88214",
    amount: "$1,750.00",
    tax: "$140.00",
    total: "$1,890.00",
    status: "Extracted",
  },
  {
    vendor: "CloudSync Inc.",
    date: "2026-02-20",
    invoiceNumber: "CS-2026-0091",
    amount: "$899.00",
    tax: "$71.92",
    total: "$970.92",
    status: "Extracted",
  },
  {
    vendor: "Pinnacle Office Supply",
    date: "2026-02-18",
    invoiceNumber: "POS-33847",
    amount: "$326.50",
    tax: "$26.12",
    total: "$352.62",
    status: "Extracted",
  },
  {
    vendor: "Meridian Consulting Group",
    date: "2026-02-14",
    invoiceNumber: "MCG-7720",
    amount: "$12,500.00",
    tax: "$1,000.00",
    total: "$13,500.00",
    status: "Extracted",
  },
];

const MOCK_HISTORY: HistoryItem[] = [
  {
    id: "h1",
    fileName: "february_invoices_batch.pdf",
    dateProcessed: "2026-02-28",
    pages: 12,
    fieldsExtracted: 42,
  },
  {
    id: "h2",
    fileName: "supplier_receipt_technova.pdf",
    dateProcessed: "2026-02-25",
    pages: 2,
    fieldsExtracted: 7,
  },
  {
    id: "h3",
    fileName: "cloud_hosting_invoice.png",
    dateProcessed: "2026-02-20",
    pages: 1,
    fieldsExtracted: 6,
  },
  {
    id: "h4",
    fileName: "office_supplies_q1.pdf",
    dateProcessed: "2026-02-18",
    pages: 4,
    fieldsExtracted: 14,
  },
  {
    id: "h5",
    fileName: "consulting_contract_mcg.pdf",
    dateProcessed: "2026-02-14",
    pages: 8,
    fieldsExtracted: 28,
  },
  {
    id: "h6",
    fileName: "electricity_bill_jan.jpg",
    dateProcessed: "2026-02-10",
    pages: 1,
    fieldsExtracted: 5,
  },
  {
    id: "h7",
    fileName: "legal_retainer_agreement.pdf",
    dateProcessed: "2026-02-05",
    pages: 6,
    fieldsExtracted: 18,
  },
  {
    id: "h8",
    fileName: "travel_expenses_dec25.pdf",
    dateProcessed: "2026-01-31",
    pages: 3,
    fieldsExtracted: 11,
  },
];

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

export default function DashboardPage() {
  /* --- State --------------------------------------------------------------- */
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<SelectedFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingFileName, setProcessingFileName] = useState("");
  const [processingProgress, setProcessingProgress] = useState(0);
  const [results, setResults] = useState<ExtractionRow[] | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  /* --- Handlers ------------------------------------------------------------ */

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const droppedFiles = Array.from(e.dataTransfer.files).map((f) => ({
      name: f.name,
      size: f.size,
    }));
    if (droppedFiles.length > 0) {
      setSelectedFiles(droppedFiles);
      setResults(null);
    }
  }, []);

  const handleFileSelect = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const selected = Array.from(files).map((f) => ({
      name: f.name,
      size: f.size,
    }));
    if (selected.length > 0) {
      setSelectedFiles(selected);
      setResults(null);
    }
  }, []);

  const handleProcessAll = useCallback(() => {
    if (selectedFiles.length === 0) return;
    setIsProcessing(true);
    setProcessingProgress(0);

    const totalSteps = selectedFiles.length;
    let currentStep = 0;

    const processNext = () => {
      if (currentStep >= totalSteps) {
        setIsProcessing(false);
        setProcessingFileName("");
        setProcessingProgress(100);
        setResults(MOCK_EXTRACTIONS.slice(0, Math.min(totalSteps, MOCK_EXTRACTIONS.length)));
        return;
      }

      setProcessingFileName(selectedFiles[currentStep].name);
      setProcessingProgress(Math.round(((currentStep + 0.5) / totalSteps) * 100));

      currentStep++;
      setTimeout(processNext, 2000 / totalSteps);
    };

    processNext();
  }, [selectedFiles]);

  const handleExportCSV = useCallback(() => {
    if (!results) return;
    const csvData = results.map((r) => ({
      Vendor: r.vendor,
      Date: r.date,
      "Invoice #": r.invoiceNumber,
      Amount: r.amount,
      Tax: r.tax,
      Total: r.total,
      Status: r.status,
    }));
    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    saveAs(blob, "docuharvest_export.csv");
  }, [results]);

  const handleExportExcel = useCallback(() => {
    if (!results) return;
    const csvData = results.map((r) => ({
      Vendor: r.vendor,
      Date: r.date,
      "Invoice #": r.invoiceNumber,
      Amount: r.amount,
      Tax: r.tax,
      Total: r.total,
      Status: r.status,
    }));
    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    saveAs(blob, "docuharvest_export.xlsx");
  }, [results]);

  const clearFiles = useCallback(() => {
    setSelectedFiles([]);
    setResults(null);
    setIsProcessing(false);
    setProcessingProgress(0);
    setProcessingFileName("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, []);

  /* --- Filtered history ---------------------------------------------------- */

  const filteredHistory = searchQuery
    ? MOCK_HISTORY.filter((h) =>
        h.fileName.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : MOCK_HISTORY;

  /* --- Render -------------------------------------------------------------- */

  return (
    <div className="min-h-screen" style={{ background: "#FAFAF8" }}>
      {/* ------------------------------------------------------------------ */}
      {/*  Top Bar                                                           */}
      {/* ------------------------------------------------------------------ */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-800 transition-colors hover:text-amber-600"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 shadow-sm">
              <FileText className="h-4.5 w-4.5 text-white" strokeWidth={2.5} />
            </div>
            DocuHarvest
          </Link>

          {/* Usage stats */}
          <div className="hidden items-center gap-2 sm:flex">
            <BarChart3 className="h-4 w-4 text-slate-400" />
            <span className="text-sm text-slate-500">
              <span className="font-semibold text-slate-700">47</span> pages processed
              this month /{" "}
              <span className="font-medium text-amber-600">100 free</span>
            </span>
            <div className="ml-2 h-2 w-32 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all"
                style={{ width: "47%" }}
              />
            </div>
          </div>

          {/* Avatar */}
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 ring-2 ring-white transition-colors hover:bg-slate-200"
          >
            <User className="h-4.5 w-4.5" />
          </button>
        </div>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/*  Main Content                                                      */}
      {/* ------------------------------------------------------------------ */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* -------------------------------------------------------------- */}
        {/*  Upload Zone                                                    */}
        {/* -------------------------------------------------------------- */}
        <section className="fade-in mb-8">
          <div
            className={`relative overflow-hidden rounded-xl border-2 border-dashed bg-white shadow-sm transition-all duration-200 ${
              isDragOver
                ? "upload-zone-active border-amber-400 bg-amber-50/50 shadow-md"
                : "border-slate-200 hover:border-amber-300 hover:shadow"
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {/* Processing overlay */}
            {isProcessing && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-white/95 backdrop-blur-sm">
                <Loader2 className="h-10 w-10 animate-spin text-amber-500" />
                <div className="w-full max-w-md px-8">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">
                      Extracting data from{" "}
                      <span className="text-amber-600">{processingFileName}</span>
                    </span>
                    <span className="text-slate-400">{processingProgress}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-300 ease-out"
                      style={{ width: `${processingProgress}%` }}
                    />
                  </div>
                </div>
                <p className="text-sm text-slate-400">
                  AI is analyzing document structure and extracting fields...
                </p>
              </div>
            )}

            {/* Upload content */}
            {selectedFiles.length === 0 ? (
              /* Empty state — drop zone */
              <label
                htmlFor="file-upload"
                className="flex cursor-pointer flex-col items-center justify-center px-6 py-20"
              >
                <div
                  className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-200 ${
                    isDragOver
                      ? "scale-110 bg-amber-100 text-amber-600"
                      : "bg-slate-50 text-slate-400"
                  }`}
                >
                  <Upload className="h-7 w-7" strokeWidth={1.5} />
                </div>
                <p className="mb-1.5 text-lg font-semibold text-slate-700">
                  Drop PDFs here or click to browse
                </p>
                <p className="text-sm text-slate-400">
                  Supports PDF, PNG, JPG — up to 50 files at once
                </p>
                <input
                  ref={fileInputRef}
                  id="file-upload"
                  type="file"
                  className="hidden"
                  accept=".pdf,.png,.jpg,.jpeg"
                  multiple
                  onChange={handleFileSelect}
                />
              </label>
            ) : (
              /* Files selected — list */
              <div className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-700">
                    {selectedFiles.length} file{selectedFiles.length > 1 ? "s" : ""}{" "}
                    selected
                  </h3>
                  <button
                    type="button"
                    onClick={clearFiles}
                    className="flex items-center gap-1 rounded-md px-2 py-1 text-xs text-slate-400 transition-colors hover:bg-slate-50 hover:text-slate-600"
                  >
                    <X className="h-3.5 w-3.5" />
                    Clear
                  </button>
                </div>

                <div className="mb-5 max-h-52 space-y-1.5 overflow-y-auto">
                  {selectedFiles.map((file, i) => (
                    <div
                      key={`${file.name}-${i}`}
                      className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50/60 px-4 py-2.5"
                    >
                      <FileText className="h-4 w-4 shrink-0 text-amber-500" />
                      <span className="min-w-0 flex-1 truncate text-sm font-medium text-slate-700">
                        {file.name}
                      </span>
                      <span className="shrink-0 text-xs text-slate-400">
                        {formatFileSize(file.size)}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleProcessAll}
                  disabled={isProcessing}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-amber-600 hover:shadow-md active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <BarChart3 className="h-4 w-4" />
                  Process All
                </button>
              </div>
            )}
          </div>
        </section>

        {/* -------------------------------------------------------------- */}
        {/*  Extraction Results                                             */}
        {/* -------------------------------------------------------------- */}
        {results && results.length > 0 && (
          <section className="fade-in mb-8">
            <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
              {/* Header */}
              <div className="flex flex-col gap-3 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50">
                    <CheckCircle className="h-5 w-5 text-emerald-500" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-slate-800">
                      {results.length} document{results.length > 1 ? "s" : ""} processed
                    </h2>
                    <p className="text-xs text-slate-400">
                      All fields extracted successfully
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleExportCSV}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-slate-300 hover:bg-slate-50 hover:shadow-sm active:scale-[0.98]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export CSV
                  </button>
                  <button
                    type="button"
                    onClick={handleExportExcel}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 transition-all hover:bg-emerald-100 hover:shadow-sm active:scale-[0.98]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export Excel
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/80">
                      <th className="whitespace-nowrap px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Vendor
                      </th>
                      <th className="whitespace-nowrap px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Date
                      </th>
                      <th className="whitespace-nowrap px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Invoice #
                      </th>
                      <th className="whitespace-nowrap px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Amount
                      </th>
                      <th className="whitespace-nowrap px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Tax
                      </th>
                      <th className="whitespace-nowrap px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Total
                      </th>
                      <th className="whitespace-nowrap px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {results.map((row, i) => (
                      <tr
                        key={row.invoiceNumber}
                        className={`transition-colors hover:bg-amber-50/40 ${
                          i % 2 === 1 ? "bg-slate-50/40" : "bg-white"
                        }`}
                      >
                        <td className="whitespace-nowrap px-6 py-3.5 font-medium text-slate-800">
                          {row.vendor}
                        </td>
                        <td className="whitespace-nowrap px-6 py-3.5 text-slate-500">
                          {formatDate(row.date)}
                        </td>
                        <td className="whitespace-nowrap px-6 py-3.5 font-mono text-xs text-slate-500">
                          {row.invoiceNumber}
                        </td>
                        <td className="whitespace-nowrap px-6 py-3.5 text-right text-slate-700">
                          {row.amount}
                        </td>
                        <td className="whitespace-nowrap px-6 py-3.5 text-right text-slate-400">
                          {row.tax}
                        </td>
                        <td className="whitespace-nowrap px-6 py-3.5 text-right font-semibold text-slate-800">
                          {row.total}
                        </td>
                        <td className="whitespace-nowrap px-6 py-3.5 text-center">
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                            <CheckCircle className="h-3 w-3" />
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* -------------------------------------------------------------- */}
        {/*  Processing History                                             */}
        {/* -------------------------------------------------------------- */}
        <section className="fade-in">
          <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
            {/* Header */}
            <div className="flex flex-col gap-3 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100">
                  <Clock className="h-5 w-5 text-slate-500" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-slate-800">
                    Processing History
                  </h2>
                  <p className="text-xs text-slate-400">
                    {MOCK_HISTORY.length} recent extractions
                  </p>
                </div>
              </div>
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300" />
                <input
                  type="text"
                  placeholder="Search files..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50/80 py-2 pl-9 pr-4 text-sm text-slate-600 placeholder:text-slate-300 transition-all focus:border-amber-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-100 sm:w-64"
                />
              </div>
            </div>

            {/* List */}
            <div className="divide-y divide-slate-50">
              {filteredHistory.length === 0 ? (
                <div className="px-6 py-12 text-center text-sm text-slate-400">
                  No matching files found.
                </div>
              ) : (
                filteredHistory.map((item) => (
                  <div
                    key={item.id}
                    className="group flex items-center gap-4 px-6 py-4 transition-colors hover:bg-slate-50/60"
                  >
                    {/* Icon */}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-500 transition-colors group-hover:bg-amber-100">
                      <FileText className="h-5 w-5" />
                    </div>

                    {/* Info */}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-700 group-hover:text-slate-900">
                        {item.fileName}
                      </p>
                      <div className="mt-0.5 flex items-center gap-3 text-xs text-slate-400">
                        <span>{formatDate(item.dateProcessed)}</span>
                        <span className="h-1 w-1 rounded-full bg-slate-300" />
                        <span>
                          {item.pages} page{item.pages > 1 ? "s" : ""}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-slate-300" />
                        <span>{item.fieldsExtracted} fields extracted</span>
                      </div>
                    </div>

                    {/* View button */}
                    <button
                      type="button"
                      className="flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 opacity-0 transition-all hover:border-amber-200 hover:bg-amber-50 hover:text-amber-700 group-hover:opacity-100"
                    >
                      View
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
