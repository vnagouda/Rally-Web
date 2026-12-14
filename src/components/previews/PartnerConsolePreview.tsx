"use client";

import { assetPath } from "@/lib/assetPath";

export type ConsoleViewId = "daysheet" | "memberships" | "reports";

interface PartnerConsolePreviewProps {
  activeView?: ConsoleViewId;
  compact?: boolean;
}

export function PartnerConsolePreview({
  activeView = "daysheet",
}: PartnerConsolePreviewProps) {
  return (
    <div className="w-full h-full bg-[#141417] text-[#F5F5F7] flex flex-col justify-between p-5 sm:p-6 select-none overflow-hidden text-left">
      {/* Minimal Top Bar */}
      <div className="flex items-center justify-between border-b border-[#27272A] pb-3.5 gap-3">
        <div className="flex items-center gap-2.5">
          <img
            src={assetPath("/brand/logo-icon.svg")}
            alt="Rally Partner Console"
            className="w-6 h-6 rounded-md"
          />
          <p className="text-[13px] font-bold tracking-tight text-[#FFFFFF]">
            Partner Console
          </p>
        </div>

        <span className="text-[11px] font-semibold text-[#0F9D8F] tabular-nums">
          Live Day Sheet
        </span>
      </div>

      {/* Main View Content */}
      <div className="flex-1 pt-4 flex flex-col justify-between overflow-hidden">
        {activeView === "daysheet" && <DaySheetView />}
        {activeView === "memberships" && <MembershipsView />}
        {activeView === "reports" && <ReportsView />}
      </div>
    </div>
  );
}

function DaySheetView() {
  const rows = [
    {
      time: "18:00",
      c1: { label: "Rally Doubles", meta: "£26.00 Paid", accent: "teal" },
      c2: { label: "Quiet Hour", meta: "Open to Fill", accent: "neutral" },
    },
    {
      time: "19:00",
      c1: { label: "Rally Doubles", meta: "£26.00 Paid", accent: "teal" },
      c2: { label: "3 of 4 Joined", meta: "£6.50 / player", accent: "apricot" },
    },
    {
      time: "20:00",
      c1: { label: "Member Booking", meta: "£10.00 Paid", accent: "teal" },
      c2: { label: "Club Block", meta: "Auto Protected", accent: "neutral" },
    },
  ];

  return (
    <div className="flex flex-col gap-3 h-full justify-between">
      <div className="grid grid-cols-12 gap-2.5 text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA] border-b border-[#27272A] pb-2">
        <div className="col-span-2">Time</div>
        <div className="col-span-5">Court 1</div>
        <div className="col-span-5">Court 2</div>
      </div>

      <div className="flex flex-col gap-2.5 flex-1 justify-center">
        {rows.map((row) => (
          <div
            key={row.time}
            className="grid grid-cols-12 gap-2.5 items-stretch text-[11px] tabular-nums"
          >
            <div className="col-span-2 flex items-center font-bold text-[#A1A1AA]">
              {row.time}
            </div>
            {[row.c1, row.c2].map((cell, idx) => (
              <div
                key={idx}
                className={`col-span-5 rounded-xl px-3 py-2.5 border ${
                  cell.accent === "teal"
                    ? "bg-[#0F9D8F]/14 border-[#0F9D8F]/35"
                    : cell.accent === "apricot"
                    ? "bg-[#EA580C]/14 border-[#EA580C]/45"
                    : "bg-[#1C1C20] border-[#27272A]"
                }`}
              >
                <p className="font-semibold text-[#FFFFFF] truncate">
                  {cell.label}
                </p>
                <p className="text-[10px] text-[#A1A1AA] mt-0.5 truncate">
                  {cell.meta}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function MembershipsView() {
  const rules = [
    { label: "Verified Members", value: "£10.00 / hr", state: "1 Account / ID" },
    { label: "Visitor Hours", value: "£26.00 / hr", state: "Auto Applied" },
    { label: "Schedule Pricing", value: "100% Covered", state: "Zero Gaps" },
  ];

  return (
    <div className="flex flex-col gap-5 h-full justify-between">
      <div className="grid grid-cols-2 gap-4 border-b border-[#27272A] pb-4 tabular-nums">
        <div>
          <p className="text-[#A1A1AA] uppercase text-[10px]">Pricing Check</p>
          <p className="text-[#0F9D8F] font-extrabold text-[20px] mt-1">100%</p>
        </div>
        <div>
          <p className="text-[#A1A1AA] uppercase text-[10px]">Member Roster</p>
          <p className="text-[#FFFFFF] font-extrabold text-[20px] mt-1">CSV Sync</p>
        </div>
      </div>

      <div className="flex flex-col flex-1 justify-center">
        {rules.map((r) => (
          <div
            key={r.label}
            className="flex items-center justify-between py-3 border-b border-[#27272A]/80 text-[12px] tabular-nums"
          >
            <span className="font-semibold text-[#FFFFFF]">{r.label}</span>
            <div className="flex items-center gap-4">
              <span className="text-[#A1A1AA]">{r.value}</span>
              <span className="text-[#0F9D8F] font-semibold hidden sm:inline">
                {r.state}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReportsView() {
  const exports = [
    { name: "Bookings Ledger", format: "CSV Ready" },
    { name: "Direct Stripe Payouts", format: "CSV Ready" },
    { name: "Club Credit Wallet", format: "CSV Ready" },
  ];

  return (
    <div className="flex flex-col gap-5 h-full justify-between">
      <div className="grid grid-cols-2 gap-4 border-b border-[#27272A] pb-4 tabular-nums">
        <div>
          <p className="text-[#A1A1AA] uppercase text-[10px]">Settlement</p>
          <p className="text-[#0F9D8F] font-extrabold text-[20px] mt-1">
            100% Direct
          </p>
        </div>
        <div>
          <p className="text-[#A1A1AA] uppercase text-[10px]">Pilot Fee</p>
          <p className="text-[#EA580C] font-extrabold text-[20px] mt-1">
            £0.00
          </p>
        </div>
      </div>

      <div className="flex flex-col flex-1 justify-center">
        {exports.map((exp) => (
          <div
            key={exp.name}
            className="flex items-center justify-between py-3 border-b border-[#27272A]/80 text-[12px]"
          >
            <span className="font-semibold text-[#FFFFFF]">{exp.name}</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#0F9D8F]">
              {exp.format}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
