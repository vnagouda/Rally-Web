"use client";

import { assetPath } from "@/lib/assetPath";

export type ConsoleViewId = "daysheet" | "memberships" | "reports";

interface PartnerConsolePreviewProps {
  activeView?: ConsoleViewId;
  compact?: boolean;
}

export function PartnerConsolePreview({
  activeView = "daysheet",
  compact = false,
}: PartnerConsolePreviewProps) {
  return (
    <div className="w-full h-full bg-[#141417] text-[#F5F5F7] flex flex-col justify-between p-4 sm:p-5 select-none overflow-hidden text-left">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-[#27272A] pb-3 gap-3">
        <div className="flex items-center gap-3">
          <img
            src={assetPath("/brand/logo-icon.svg")}
            alt="Rally Partner Console"
            className="w-6 h-6 rounded-md"
          />
          <div>
            <p className="text-[12px] font-bold tracking-tight text-[#FFFFFF]">
              Rally Partner Console
            </p>
            <p className="text-[10px] text-[#A1A1AA]">
              Illustrative UK Club Preview (Europe/London)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-[10px] font-semibold tabular-nums">
          <span className="text-[#0F9D8F]">30s Live Sync</span>
          <span className="text-[#A1A1AA] hidden sm:inline">Stripe Direct</span>
        </div>
      </div>

      {/* Main View Content */}
      <div className="flex-1 py-3 overflow-hidden flex flex-col justify-between">
        {activeView === "daysheet" && <DaySheetView compact={compact} />}
        {activeView === "memberships" && <MembershipsView compact={compact} />}
        {activeView === "reports" && <ReportsView compact={compact} />}
      </div>

      {/* Bottom Operational Status Strip */}
      <div className="pt-2.5 border-t border-[#27272A] flex items-center justify-between text-[10px] text-[#A1A1AA] tabular-nums">
        <span>Founding Pilot Fee: £0.00</span>
        <span className="text-[#F5F5F7] font-semibold">
          100% Pricing Coverage Verified
        </span>
      </div>
    </div>
  );
}

function DaySheetView({ compact }: { compact: boolean }) {
  const rows = [
    {
      time: "17:00",
      c1: { label: "Rally Doubles 4/4", meta: "£26.00 Paid", accent: "teal" },
      c2: { label: "Carved Quiet Slot", meta: "£26.00 Open", accent: "muted" },
      c3: { label: "Reception Walk-in", meta: "£10.00 Member", accent: "neutral" },
    },
    {
      time: "18:00",
      c1: { label: "Rally Doubles 4/4", meta: "£26.00 Paid", accent: "teal" },
      c2: { label: "Rally Doubles 3/4", meta: "10:00 Hold", accent: "apricot" },
      c3: { label: "Club Night Block", meta: "Recurring", accent: "neutral" },
    },
    {
      time: "19:00",
      c1: { label: "Rally Doubles 4/4", meta: "£26.00 Paid", accent: "teal" },
      c2: { label: "Rally Member 4/4", meta: "£10.00 Credit", accent: "teal" },
      c3: { label: "Squash Court 1", meta: "£18.00 Paid", accent: "teal" },
    },
    {
      time: "20:00",
      c1: { label: "Rally Doubles 4/4", meta: "£26.00 Paid", accent: "teal" },
      c2: { label: "Maintenance Block", meta: "Auto 100% Refund", accent: "apricot" },
      c3: { label: "Table Tennis Studio", meta: "£14.00 Paid", accent: "teal" },
    },
  ];

  const displayedRows = compact ? rows.slice(0, 3) : rows;

  return (
    <div className="flex flex-col gap-2.5 h-full justify-between">
      <div className="flex items-center justify-between text-[10px] text-[#A1A1AA]">
        <div className="flex items-center gap-3 font-semibold">
          <span className="text-[#FFFFFF] border-b border-[#EA580C] pb-0.5">
            Badminton
          </span>
          <span>Squash</span>
          <span>Tennis</span>
          <span className="hidden sm:inline">Pickleball</span>
          <span className="hidden sm:inline">Studios</span>
        </div>
        <span className="tabular-nums text-[#F5F5F7] font-semibold">
          Walk-in Desk Ready
        </span>
      </div>

      <div className="grid grid-cols-12 gap-1.5 text-[9px] font-semibold uppercase tracking-wider text-[#A1A1AA] border-b border-[#27272A] pb-1.5">
        <div className="col-span-2">Time</div>
        <div className="col-span-5 sm:col-span-3">Court 1</div>
        <div className="col-span-5 sm:col-span-4">Court 2</div>
        <div className="hidden sm:block sm:col-span-3">Multi-Sport</div>
      </div>

      <div className="flex flex-col gap-1.5 flex-1 justify-center">
        {displayedRows.map((row) => (
          <div
            key={row.time}
            className="grid grid-cols-12 gap-1.5 items-stretch text-[10px] tabular-nums"
          >
            <div className="col-span-2 flex items-center font-bold text-[#A1A1AA]">
              {row.time}
            </div>
            {[
              { cell: row.c1, span: "col-span-5 sm:col-span-3" },
              { cell: row.c2, span: "col-span-5 sm:col-span-4" },
              { cell: row.c3, span: "hidden sm:block sm:col-span-3" },
            ].map(({ cell, span }, idx) => (
              <div
                key={idx}
                className={`${span} rounded-md px-2 py-1.5 border ${
                  cell.accent === "teal"
                    ? "bg-[#0F9D8F]/15 border-[#0F9D8F]/40"
                    : cell.accent === "apricot"
                    ? "bg-[#EA580C]/15 border-[#EA580C]/50"
                    : "bg-[#1C1C20] border-[#27272A]"
                }`}
              >
                <p className="font-semibold text-[#FFFFFF] truncate">
                  {cell.label}
                </p>
                <p className="text-[9px] text-[#A1A1AA] truncate">{cell.meta}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function MembershipsView({ compact }: { compact: boolean }) {
  const members = [
    { id: "MEM-1042", name: "Claire H.", tariff: "£10.00/hr Member", status: "Verified 1:1" },
    { id: "MEM-1089", name: "David R.", tariff: "£10.00/hr Member", status: "Verified 1:1" },
    { id: "MEM-1124", name: "Ananya P.", tariff: "£10.00/hr Member", status: "Verified 1:1" },
    { id: "VISITOR", name: "Non-Member", tariff: "£26.00/hr Visitor", status: "Auto Applied" },
  ];

  const displayed = compact ? members.slice(0, 3) : members;

  return (
    <div className="flex flex-col gap-3 h-full justify-between">
      <div className="grid grid-cols-3 gap-2 border-b border-[#27272A] pb-2.5 text-[10px] tabular-nums">
        <div>
          <p className="text-[#A1A1AA] uppercase text-[9px]">Pricing Coverage</p>
          <p className="text-[#0F9D8F] font-extrabold text-[13px] mt-0.5">100.0%</p>
        </div>
        <div>
          <p className="text-[#A1A1AA] uppercase text-[9px]">ID Enforcement</p>
          <p className="text-[#FFFFFF] font-bold text-[13px] mt-0.5">1 Account / ID</p>
        </div>
        <div>
          <p className="text-[#A1A1AA] uppercase text-[9px]">Slot Durations</p>
          <p className="text-[#FFFFFF] font-bold text-[13px] mt-0.5">40 to 120 min</p>
        </div>
      </div>

      <div className="flex flex-col flex-1 justify-center">
        <div className="grid grid-cols-12 text-[9px] uppercase tracking-wider text-[#A1A1AA] pb-1.5 border-b border-[#27272A]">
          <span className="col-span-4 sm:col-span-3">Roster ID</span>
          <span className="hidden sm:inline sm:col-span-3">Account</span>
          <span className="col-span-4 sm:col-span-3">Tariff</span>
          <span className="col-span-4 sm:col-span-3 text-right">Lock State</span>
        </div>
        {displayed.map((m) => (
          <div
            key={m.id}
            className="grid grid-cols-12 py-2 border-b border-[#27272A]/70 text-[10px] tabular-nums items-center gap-1"
          >
            <span className="col-span-4 sm:col-span-3 font-semibold text-[#FFFFFF] truncate">{m.id}</span>
            <span className="hidden sm:inline sm:col-span-3 text-[#A1A1AA] truncate">{m.name}</span>
            <span className="col-span-4 sm:col-span-3 text-[#F5F5F7] font-medium truncate">{m.tariff}</span>
            <span className="col-span-4 sm:col-span-3 text-right text-[#0F9D8F] font-semibold truncate">
              {m.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReportsView({ compact }: { compact: boolean }) {
  const exports = [
    { name: "Bookings Ledger CSV", detail: "Gross court fees by tariff and duration" },
    { name: "Stripe Payouts CSV", detail: "100% direct bank settlements (£0.00 pilot fee)" },
    { name: "Club Credit Wallet CSV", detail: "Closed-loop balances and £50.00 top-up fees" },
    { name: "Refunds and Blocks CSV", detail: "100% automated court-block player refunds" },
  ];

  const displayed = compact ? exports.slice(0, 3) : exports;

  return (
    <div className="flex flex-col gap-3 h-full justify-between">
      <div className="grid grid-cols-3 gap-2 border-b border-[#27272A] pb-2.5 text-[10px] tabular-nums">
        <div>
          <p className="text-[#A1A1AA] uppercase text-[9px]">Direct Settlement</p>
          <p className="text-[#0F9D8F] font-extrabold text-[13px] mt-0.5">100% Club Bank</p>
        </div>
        <div>
          <p className="text-[#A1A1AA] uppercase text-[9px]">Wallet Fee Shift</p>
          <p className="text-[#EA580C] font-bold text-[13px] mt-0.5">~3.5% to ~1.9%</p>
        </div>
        <div>
          <p className="text-[#A1A1AA] uppercase text-[9px]">Credit Splits</p>
          <p className="text-[#FFFFFF] font-bold text-[13px] mt-0.5">£0.00 Card Fee</p>
        </div>
      </div>

      <div className="flex flex-col flex-1 justify-center">
        {displayed.map((exp) => (
          <div
            key={exp.name}
            className="flex items-center justify-between py-2 border-b border-[#27272A]/70 text-[10px]"
          >
            <div>
              <p className="font-semibold text-[#FFFFFF]">{exp.name}</p>
              <p className="text-[9px] text-[#A1A1AA]">{exp.detail}</p>
            </div>
            <span className="text-[9px] font-semibold uppercase tracking-wider text-[#0F9D8F] border border-[#0F9D8F]/40 rounded-full px-2 py-0.5 shrink-0">
              CSV Ready
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
