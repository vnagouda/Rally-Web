"use client";

function PhoneStatusBar({ dark = false }: { dark?: boolean }) {
  const ink = dark ? "text-[#F5F5F7]" : "text-[#111113]";
  const bar = dark ? "bg-[#F5F5F7]" : "bg-[#111113]";
  return (
    <div
      className={`relative flex items-center justify-between pt-1 pb-1 px-0.5 text-[8.5px] font-bold tabular-nums ${ink}`}
    >
      <span>19:00</span>
      <div
        aria-hidden="true"
        className="w-[54px] h-[14px] rounded-full bg-[#09090B] flex items-center justify-end pr-1.5"
      >
        <div className="w-[5px] h-[5px] rounded-full bg-[#1C2538] ring-1 ring-[#2A3348]" />
      </div>
      <div className="flex items-center gap-1" aria-hidden="true">
        <div className="flex items-end gap-[1px] h-[7px]">
          <span className={`w-[1.5px] h-[3px] rounded-xs ${bar}`} />
          <span className={`w-[1.5px] h-[4.5px] rounded-xs ${bar}`} />
          <span className={`w-[1.5px] h-[6px] rounded-xs ${bar}`} />
          <span className={`w-[1.5px] h-[7px] rounded-xs ${bar}`} />
        </div>
        <div
          className={`w-[13px] h-[7px] rounded-[2px] border p-[1px] flex items-center ${
            dark ? "border-[#F5F5F7]/70" : "border-[#111113]/70"
          }`}
        >
          <span className={`block w-full h-full rounded-[1px] ${bar}`} />
        </div>
      </div>
    </div>
  );
}

export function MobileSlotsPreview() {
  const slots = [
    { time: "18:00", court: "Court 1", price: "£26.00", selected: false },
    { time: "19:00", court: "Court 2", price: "£26.00", selected: true },
    { time: "20:00", court: "Court 3", price: "£10.00", selected: false },
  ];

  return (
    <div className="w-full h-full bg-[#F5F5F7] text-[#111113] flex flex-col justify-between px-3 pt-1 pb-2.5 select-none overflow-hidden text-left">
      <PhoneStatusBar />

      <div className="mt-3">
        <p className="text-[14px] font-extrabold tracking-[-0.03em] text-[#111113] leading-tight">
          Book a Court
        </p>
        <p className="text-[9.5px] text-[#52525B] mt-0.5 tabular-nums">
          Thursday evening
        </p>
      </div>

      <div className="my-auto flex flex-col gap-2">
        {slots.map((slot) => (
          <div
            key={slot.time}
            className={`flex items-center justify-between px-2.5 py-2.5 rounded-xl border text-[10px] tabular-nums ${
              slot.selected
                ? "bg-[#111113] text-[#FFFFFF] border-[#EA580C]"
                : "bg-[#FFFFFF] text-[#111113] border-[#E2E2E4]"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="font-bold">{slot.time}</span>
              <span
                className={
                  slot.selected ? "text-[#A1A1AA]" : "text-[#52525B]"
                }
              >
                {slot.court}
              </span>
            </div>
            <span className="font-bold">{slot.price}</span>
          </div>
        ))}
      </div>

      <div className="pt-2">
        <div className="flex items-center justify-between text-[9px] text-[#52525B] mb-2 tabular-nums px-0.5">
          <span>4-way split</span>
          <span className="font-bold text-[#111113]">£6.50 each</span>
        </div>
        <div className="w-full py-2 rounded-full bg-[#18181B] text-[#FFFFFF] text-center text-[10px] font-semibold">
          Book Court 2
        </div>
        <div className="w-12 h-[3px] rounded-full bg-[#111113]/20 mx-auto mt-2.5" />
      </div>
    </div>
  );
}

export function MobileCheckoutPreview() {
  return (
    <div className="w-full h-full bg-[#111113] text-[#F5F5F7] flex flex-col justify-between px-3 pt-1 pb-2.5 select-none text-left overflow-hidden">
      <PhoneStatusBar dark />

      <div className="mt-4">
        <p className="text-[9px] uppercase tracking-wider text-[#A1A1AA] font-semibold">
          Auto Split
        </p>
        <p className="text-[28px] font-extrabold tracking-[-0.04em] text-[#FFFFFF] leading-none mt-1 tabular-nums">
          £6.50
        </p>
        <p className="text-[9.5px] text-[#A1A1AA] mt-1 tabular-nums">
          Your share of £26.00
        </p>
      </div>

      <div className="my-auto border-t border-b border-[#27272A] py-3 flex flex-col gap-2.5 text-[10px] tabular-nums">
        <div className="flex justify-between">
          <span className="text-[#A1A1AA]">Court 2</span>
          <span className="font-semibold text-[#FFFFFF]">Thu 19:00</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#A1A1AA]">Host refund</span>
          <span className="font-semibold text-[#0F9D8F]">+£19.50 auto</span>
        </div>
      </div>

      <div className="pt-2">
        <div className="w-full py-2 rounded-full bg-[#EA580C] text-[#111113] text-center text-[10px] font-bold">
          Confirm Spot
        </div>
        <div className="w-12 h-[3px] rounded-full bg-[#FFFFFF]/25 mx-auto mt-2.5" />
      </div>
    </div>
  );
}

export function MobileGameDetailPreview() {
  const players = [
    { initials: "SH", label: "Host", filled: true },
    { initials: "PK", label: "Paid", filled: true },
    { initials: "TB", label: "Paid", filled: true },
    { initials: "+", label: "Open", filled: false },
  ];

  return (
    <div className="w-full h-full bg-[#F5F5F7] text-[#111113] flex flex-col justify-between px-3 pt-1 pb-2.5 select-none text-left overflow-hidden">
      <PhoneStatusBar />

      <div className="mt-4">
        <p className="text-[14px] font-extrabold tracking-[-0.03em] text-[#111113] leading-tight">
          Open Doubles
        </p>
        <p className="text-[9.5px] text-[#52525B] mt-0.5 tabular-nums">
          Thu 19:00 to 20:00
        </p>
      </div>

      <div className="my-auto flex flex-col gap-3">
        <div className="grid grid-cols-4 gap-1.5">
          {players.map((p) => (
            <div key={p.initials} className="flex flex-col items-center gap-1">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  p.filled
                    ? "bg-[#18181B] text-[#FFFFFF]"
                    : "bg-[#FFFFFF] text-[#EA580C] border border-dashed border-[#EA580C]"
                }`}
              >
                {p.initials}
              </div>
              <span className="text-[8px] font-semibold text-[#52525B]">
                {p.label}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-[#E2E2E4] pt-2.5 flex items-center justify-between text-[9.5px] tabular-nums">
          <span className="text-[#52525B]">Skill band</span>
          <span className="font-bold text-[#111113]">Level 4 to 5</span>
        </div>
      </div>

      <div className="pt-2">
        <div className="w-full py-2 rounded-full bg-[#18181B] text-[#FFFFFF] text-center text-[10px] font-bold tabular-nums">
          Join for £6.50
        </div>
        <div className="w-12 h-[3px] rounded-full bg-[#111113]/20 mx-auto mt-2.5" />
      </div>
    </div>
  );
}
