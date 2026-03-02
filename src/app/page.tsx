"use client";

import Link from "next/link";
import {
  FileText,
  Upload,
  Table,
  Zap,
  Shield,
  ChevronRight,
  Check,
  ArrowRight,
  Wheat,
  Layers,
  Download,
  ScanLine,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Header                                                            */
/* ------------------------------------------------------------------ */
function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAF8]/80 backdrop-blur-md border-b border-[#E2E8F0]/60">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D97706] to-[#F59E0B] flex items-center justify-center shadow-sm">
            <Wheat className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-lg font-bold text-[#1E293B] tracking-tight">
            DocuHarvest
          </span>
        </Link>

        <nav className="hidden sm:flex items-center gap-8 text-sm font-medium text-[#475569]">
          <a href="#features" className="hover:text-[#D97706] transition-colors">
            Features
          </a>
          <a href="#pricing" className="hover:text-[#D97706] transition-colors">
            Pricing
          </a>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 bg-[#1E293B] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#334155] transition-colors"
          >
            Dashboard
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </nav>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                              */
/* ------------------------------------------------------------------ */
function Hero() {
  return (
    <section className="pt-32 pb-20 sm:pt-40 sm:pb-28 px-6 relative overflow-hidden">
      {/* Warm gradient backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-gradient-to-b from-[#FEF3C7]/50 via-[#FFFBEB]/30 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-20 right-0 w-[300px] h-[300px] bg-[#D97706]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309] text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <Zap className="w-3.5 h-3.5" />
              AI-powered document processing
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-[#0F172A] leading-[1.1] tracking-tight mb-6">
              Your documents,{" "}
              <span className="bg-gradient-to-r from-[#D97706] to-[#F59E0B] bg-clip-text text-transparent">
                harvested
              </span>{" "}
              into clean data.
            </h1>

            <p className="text-lg sm:text-xl text-[#475569] leading-relaxed mb-8">
              Drop in invoices, receipts, or contracts — get clean spreadsheet
              data in seconds. No manual entry. No templates to configure.
              Just results.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D97706] to-[#F59E0B] text-white font-semibold px-6 py-3.5 rounded-xl shadow-lg shadow-[#D97706]/20 hover:shadow-xl hover:shadow-[#D97706]/30 hover:brightness-105 transition-all text-base"
              >
                Try Free — 100 Pages/Month
                <ChevronRight className="w-4 h-4" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 bg-white border border-[#E2E8F0] text-[#334155] font-semibold px-6 py-3.5 rounded-xl hover:border-[#CBD5E1] hover:bg-[#F8FAFC] transition-all text-base"
              >
                See how it works
              </a>
            </div>
          </div>

          {/* Right: Visual — PDF to Data transformation */}
          <div className="relative lg:pl-8" aria-hidden="true">
            <div className="relative">
              {/* "Source" document card */}
              <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xl shadow-black/[0.04] p-6 w-full max-w-sm mx-auto">
                {/* PDF header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-[#FEF3C7] flex items-center justify-center">
                    <FileText className="w-5 h-5 text-[#D97706]" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#1E293B]">
                      invoice_march.pdf
                    </div>
                    <div className="text-xs text-[#94A3B8]">2 pages, 148 KB</div>
                  </div>
                </div>
                {/* Simulated document lines */}
                <div className="space-y-2.5 mb-5">
                  <div className="h-2.5 bg-[#F1F5F9] rounded-full w-full" />
                  <div className="h-2.5 bg-[#F1F5F9] rounded-full w-4/5" />
                  <div className="h-2.5 bg-[#F1F5F9] rounded-full w-full" />
                  <div className="h-2.5 bg-[#FFFBEB] rounded-full w-3/5 border border-[#FDE68A]" />
                  <div className="h-2.5 bg-[#F1F5F9] rounded-full w-full" />
                  <div className="h-2.5 bg-[#FFFBEB] rounded-full w-2/3 border border-[#FDE68A]" />
                  <div className="h-2.5 bg-[#F1F5F9] rounded-full w-4/5" />
                </div>

                {/* Arrow + AI badge */}
                <div className="flex items-center justify-center gap-2 py-3">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FDE68A]" />
                  <div className="bg-gradient-to-r from-[#D97706] to-[#F59E0B] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5">
                    <ScanLine className="w-3 h-3" />
                    AI Extract
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FDE68A]" />
                </div>

                {/* Extracted data table */}
                <div className="bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] overflow-hidden">
                  <div className="grid grid-cols-3 text-xs font-semibold text-[#64748B] bg-[#F1F5F9] px-3 py-2 border-b border-[#E2E8F0]">
                    <span>Field</span>
                    <span>Value</span>
                    <span>Confidence</span>
                  </div>
                  {[
                    { field: "Vendor", value: "Acme Corp", conf: "99%" },
                    { field: "Amount", value: "$2,450.00", conf: "99%" },
                    { field: "Date", value: "2026-03-01", conf: "98%" },
                    { field: "Due Date", value: "2026-03-31", conf: "97%" },
                  ].map((row) => (
                    <div
                      key={row.field}
                      className="grid grid-cols-3 text-xs px-3 py-2 border-b border-[#E2E8F0] last:border-0"
                    >
                      <span className="text-[#64748B]">{row.field}</span>
                      <span className="text-[#1E293B] font-medium">
                        {row.value}
                      </span>
                      <span className="text-[#059669] font-medium">
                        {row.conf}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating accent dots */}
              <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-[#FDE68A] opacity-60" />
              <div className="absolute -bottom-2 -left-2 w-4 h-4 rounded-full bg-[#D97706]/30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Social Proof                                                      */
/* ------------------------------------------------------------------ */
function SocialProof() {
  const logos = [
    "Greenline Co.",
    "BrightPath",
    "Nuvola",
    "Stackwell",
    "Fieldwork",
  ];

  return (
    <section className="py-12 px-6 border-y border-[#E2E8F0]/60 bg-[#F8FAFC]/50">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm font-medium text-[#94A3B8] tracking-wide uppercase mb-6">
          Trusted by 2,000+ small businesses
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {logos.map((name) => (
            <div
              key={name}
              className="text-[#CBD5E1] font-bold text-lg tracking-tight select-none"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  How It Works                                                      */
/* ------------------------------------------------------------------ */
function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: Upload,
      title: "Upload your documents",
      desc: "Drag and drop PDFs, photos of receipts, or scanned contracts. We handle any format.",
    },
    {
      num: "02",
      icon: ScanLine,
      title: "AI extracts the data",
      desc: "Our AI reads every line, identifies fields, and pulls structured data with 99%+ accuracy.",
    },
    {
      num: "03",
      icon: Download,
      title: "Export to spreadsheet",
      desc: "Download a clean CSV or Excel file, or push directly to your accounting software.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-4">
            Three steps to clean data
          </h2>
          <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
            No setup, no training, no complex configuration. Upload and get
            results in seconds.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-8 sm:gap-6">
          {steps.map((step, i) => (
            <div key={step.num} className="relative group">
              {/* Connector line (hidden on last item and mobile) */}
              {i < steps.length - 1 && (
                <div className="hidden sm:block absolute top-10 left-[calc(50%+40px)] right-[calc(-50%+40px)] h-px bg-gradient-to-r from-[#FDE68A] to-[#E2E8F0]" />
              )}

              <div className="flex flex-col items-center text-center">
                <div className="relative mb-5">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] border border-[#FDE68A]/60 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <step.icon className="w-8 h-8 text-[#D97706]" strokeWidth={1.8} />
                  </div>
                  <span className="absolute -top-2 -right-2 text-xs font-bold text-white bg-[#D97706] w-6 h-6 rounded-full flex items-center justify-center shadow-sm">
                    {step.num.replace("0", "")}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#1E293B] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed max-w-xs">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Features                                                          */
/* ------------------------------------------------------------------ */
function Features() {
  const features = [
    {
      icon: Zap,
      title: "Instant AI Extraction",
      desc: "Powered by state-of-the-art language models. Upload a document and get structured data in under 5 seconds.",
      accent: "from-[#D97706] to-[#F59E0B]",
      bg: "bg-[#FFFBEB]",
    },
    {
      icon: Layers,
      title: "Batch Processing",
      desc: "Upload 50 invoices at once. DocuHarvest processes them in parallel and delivers a single consolidated export.",
      accent: "from-[#0EA5E9] to-[#38BDF8]",
      bg: "bg-[#F0F9FF]",
    },
    {
      icon: Table,
      title: "Custom Templates",
      desc: "Define exactly which fields to extract. Save templates for recurring document types like invoices or purchase orders.",
      accent: "from-[#8B5CF6] to-[#A78BFA]",
      bg: "bg-[#F5F3FF]",
    },
    {
      icon: Shield,
      title: "One-Click Export",
      desc: "Download as CSV, Excel, or JSON. Connect to QuickBooks, Xero, or Google Sheets with one click.",
      accent: "from-[#059669] to-[#10B981]",
      bg: "bg-[#ECFDF5]",
    },
  ];

  return (
    <section id="features" className="py-20 sm:py-28 px-6 bg-[#F8FAFC]/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-4">
            Built for the way you work
          </h2>
          <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
            Every feature designed to save you hours of manual data entry each
            week.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl border border-[#E2E8F0] p-7 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div
                className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform`}
              >
                <f.icon
                  className={`w-6 h-6 bg-gradient-to-r ${f.accent} [background-clip:text] [-webkit-background-clip:text]`}
                  style={{
                    stroke: f.accent.includes("D97706")
                      ? "#D97706"
                      : f.accent.includes("0EA5E9")
                        ? "#0EA5E9"
                        : f.accent.includes("8B5CF6")
                          ? "#8B5CF6"
                          : "#059669",
                  }}
                  strokeWidth={1.8}
                />
              </div>
              <h3 className="text-lg font-bold text-[#1E293B] mb-2">
                {f.title}
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Pricing                                                           */
/* ------------------------------------------------------------------ */
function Pricing() {
  const tiers = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      desc: "Perfect for trying out DocuHarvest with light usage.",
      features: [
        "100 pages per month",
        "PDF and image upload",
        "CSV export",
        "Email support",
      ],
      cta: "Get Started Free",
      featured: false,
    },
    {
      name: "Starter",
      price: "$29",
      period: "/month",
      desc: "For growing businesses with regular document processing needs.",
      features: [
        "500 pages per month",
        "Batch upload (up to 50 files)",
        "CSV + Excel export",
        "Custom extraction templates",
        "Priority email support",
      ],
      cta: "Start Free Trial",
      featured: true,
    },
    {
      name: "Pro",
      price: "$79",
      period: "/month",
      desc: "Unlimited processing with integrations for serious workflows.",
      features: [
        "Unlimited pages",
        "Unlimited batch upload",
        "All export formats + JSON API",
        "QuickBooks & Xero integration",
        "Custom templates + team sharing",
        "Dedicated support",
      ],
      cta: "Start Free Trial",
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 sm:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
            Start free. Upgrade when you need more. No hidden fees, no
            surprises.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 items-start">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl border p-7 flex flex-col ${
                tier.featured
                  ? "bg-[#1E293B] border-[#334155] text-white shadow-xl shadow-[#1E293B]/10 relative sm:-mt-4 sm:mb-0"
                  : "bg-white border-[#E2E8F0] shadow-sm"
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#D97706] to-[#F59E0B] text-white text-xs font-bold px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3
                  className={`text-lg font-bold mb-1 ${
                    tier.featured ? "text-white" : "text-[#1E293B]"
                  }`}
                >
                  {tier.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span
                    className={`text-4xl font-extrabold tracking-tight ${
                      tier.featured ? "text-white" : "text-[#0F172A]"
                    }`}
                  >
                    {tier.price}
                  </span>
                  <span
                    className={`text-sm ${
                      tier.featured ? "text-[#94A3B8]" : "text-[#94A3B8]"
                    }`}
                  >
                    {tier.period}
                  </span>
                </div>
                <p
                  className={`text-sm ${
                    tier.featured ? "text-[#94A3B8]" : "text-[#64748B]"
                  }`}
                >
                  {tier.desc}
                </p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        tier.featured ? "text-[#F59E0B]" : "text-[#059669]"
                      }`}
                      strokeWidth={2.5}
                    />
                    <span
                      className={
                        tier.featured ? "text-[#CBD5E1]" : "text-[#475569]"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/dashboard"
                className={`inline-flex items-center justify-center gap-2 font-semibold px-5 py-3 rounded-xl text-sm transition-all ${
                  tier.featured
                    ? "bg-gradient-to-r from-[#D97706] to-[#F59E0B] text-white hover:brightness-110 shadow-lg shadow-[#D97706]/30"
                    : "bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0]"
                }`}
              >
                {tier.cta}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Final CTA                                                         */
/* ------------------------------------------------------------------ */
function FinalCTA() {
  return (
    <section className="py-20 sm:py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-3xl bg-gradient-to-br from-[#1E293B] to-[#0F172A] px-8 py-14 sm:px-14 sm:py-20 text-center overflow-hidden">
          {/* Decorative glows */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#D97706]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-[#F59E0B]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Stop typing. Start harvesting.
            </h2>
            <p className="text-lg text-[#94A3B8] max-w-xl mx-auto mb-8">
              Join 2,000+ businesses that have replaced hours of manual data
              entry with DocuHarvest. Start free, no credit card required.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D97706] to-[#F59E0B] text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-[#D97706]/30 hover:shadow-xl hover:shadow-[#D97706]/40 hover:brightness-110 transition-all text-base"
            >
              Try DocuHarvest Free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                            */
/* ------------------------------------------------------------------ */
function Footer() {
  return (
    <footer className="border-t border-[#E2E8F0]/60 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#D97706] to-[#F59E0B] flex items-center justify-center">
                <Wheat className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-base font-bold text-[#1E293B] tracking-tight">
                DocuHarvest
              </span>
            </div>
            <p className="text-sm text-[#94A3B8] max-w-xs">
              AI document processing for small businesses. Extract data from any
              document in seconds.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-10 text-sm">
            <div className="flex flex-col gap-2.5">
              <span className="font-semibold text-[#334155] text-xs uppercase tracking-wider">
                Product
              </span>
              <a href="#features" className="text-[#64748B] hover:text-[#D97706] transition-colors">
                Features
              </a>
              <a href="#pricing" className="text-[#64748B] hover:text-[#D97706] transition-colors">
                Pricing
              </a>
              <Link href="/dashboard" className="text-[#64748B] hover:text-[#D97706] transition-colors">
                Dashboard
              </Link>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="font-semibold text-[#334155] text-xs uppercase tracking-wider">
                Company
              </span>
              <a href="#" className="text-[#64748B] hover:text-[#D97706] transition-colors">
                About
              </a>
              <a href="#" className="text-[#64748B] hover:text-[#D97706] transition-colors">
                Privacy
              </a>
              <a href="#" className="text-[#64748B] hover:text-[#D97706] transition-colors">
                Terms
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E2E8F0]/60 text-xs text-[#94A3B8] text-center">
          &copy; {new Date().getFullYear()} DocuHarvest. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */
export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <Header />
      <Hero />
      <SocialProof />
      <HowItWorks />
      <Features />
      <Pricing />
      <FinalCTA />
      <Footer />
    </div>
  );
}
