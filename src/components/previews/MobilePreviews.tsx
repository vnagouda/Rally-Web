"use client";

function PhoneStatusBar({ dark = false }: { dark?: boolean }) {
  const ink = dark ? "text-[#F5F5F7]" : "text-[#111113]";
  const bar = dark ? "bg-[#F5F5F7]" : "bg-[#111113]";
  return (
    <div className={`relative flex items-center justify-between pt-1 pb-1 px-0.5 text-[8.5px] font-bold tabular-nums ${ink}`}>
      <span>18:45</span>
      {/* Floating Dynamic Island pill inside display */}
      <div
        aria-hidden="true"
        className="w-[56px] h-[14px] rounded-full bg-[#09090B] flex items-center justify-end pr-1.5"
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
        <div className={`w-[13px] h-[7px] rounded-[2px] border p-[1px] flex items-center ${dark ? "border-[#F5F5F7]/70" : "border-[#111113]/70"}`}>
          <span className={`block w-full h-full rounded-[1px] ${bar}`} />
        </div>
      </div>
    </div>
  );
}

export function MobileSlotsPreview() {
  const slots = [
    { time: "18:00", court: "Court 1", price: "£26.00", state: "open" as const },
    { time: "19:00", court: "Court 2", price: "£26.00", state: "selected" as const },
    { time: "20:00", court: "Court 1", price: "£10.00", state: "member" as const },
    { time: "21:00", court: "Court 3", price: "£26.00", state: "booked" as const },
  ];

  return (
    <div className="w-full h-full bg-[#F5F5F7] text-[#111113] flex flex-col justify-between px-2.5 pt-1 pb-2.5 select-none overflow-hidden text-left">
      <PhoneStatusBar />

      {/* Illustrative venue header */}
      <div className="mt-1 pb-1.5 border-b border-[#E2E2E4]">
        <div className="flex items-center justify-between gap-1">
          <span className="text-[10.5px] font-extrabold tracking-tight text-[#111113] truncate">
            Typical UK Club
          </span>
          <span className="text-[8px] font-bold uppercase tracking-wider text-[#0F9D8F] shrink-0">
            4 Open
          </span>
        </div>
        <div className="mt-0.5 flex items-center justify-between text-[8.5px] text-[#52525B] tabular-nums">
          <span>Thu 18:00 to 22:00</span>
          <span>£26.00/hr</span>
        </div>
      </div>

      {/* Duration selector strip */}
      <div className="mt-1 flex items-center justify-between border-b border-[#E2E2E4] pb-1 text-[8.5px] font-semibold tabular-nums">
        <span className="text-[#8E8E93]">40m</span>
        <span className="text-[#111113] border-b-[1.5px] border-[#EA580C] pb-0.5">60m</span>
        <span className="text-[#8E8E93]">90m</span>
        <span className="text-[#8E8E93]">120m</span>
      </div>

      {/* Live Court Slot Grid */}
      <div className="my-1.5 flex-1 flex flex-col justify-center gap-1.5 min-h-0">
        {slots.map((slot) => {
          const isSelected = slot.state === "selected";
          const isBooked = slot.state === "booked";
          const isMember = slot.state === "member";
          return (
            <div
              key={`${slot.time}-${slot.court}`}
              className={`flex items-center justify-between px-2 py-1.5 rounded-[9px] border text-[9px] tabular-nums ${
                isSelected
                  ? "bg-[#111113] text-[#FFFFFF] border-[#EA580C]"
                  : isBooked
                  ? "bg-[#ECECEF] text-[#8E8E93] border-[#E2E2E4]"
                  : "bg-[#FFFFFF] text-[#111113] border-[#E2E2E4]"
              }`}
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="font-bold">{slot.time}</span>
                <span
                  className={`truncate ${
                    isSelected ? "text-[#A1A1AA]" : "text-[#52525B]"
                  }`}
                >
                  {slot.court}
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {isMember && (
                  <span className="text-[7.5px] font-bold uppercase text-[#0F9D8F]">
                    Mem
                  </span>
                )}
                {isSelected && (
                  <span className="text-[7.5px] font-bold uppercase text-[#F9B487]">
                    10:00
                  </span>
                )}
                <span className="font-bold">
                  {isBooked ? "Filled" : slot.price}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Atomic Hold Bottom Action */}
      <div className="pt-1.5 border-t border-[#E2E2E4]">
        <div className="flex items-center justify-between text-[8.5px] mb-1 tabular-nums">
          <span className="text-[#52525B] font-medium">4-Way Split</span>
          <span className="font-extrabold text-[#111113]">£6.50 / player</span>
        </div>
        <div className="w-full py-1.5 rounded-full bg-[#18181B] text-[#FFFFFF] text-center text-[9.5px] font-semibold tracking-tight">
          Hold Court 2 for 10:00
        </div>
        <div className="w-12 h-[3px] rounded-full bg-[#111113]/20 mx-auto mt-2" />
      </div>
    </div>
  );
}

export function MobileCheckoutPreview() {
  return (
    <div className="w-full h-full bg-[#111113] text-[#F5F5F7] flex flex-col justify-between px-2.5 pt-1 pb-2.5 select-none text-left overflow-hidden">
      <PhoneStatusBar dark />

      <div className="mt-1">
        <div className="flex items-center justify-between text-[8px] font-bold uppercase tracking-wider">
          <span className="text-[#A1A1AA]">Atomic Checkout</span>
          <span className="text-[#EA580C] tabular-nums">HOLD 09:48</span>
        </div>
        <p className="text-[12px] font-extrabold tracking-tight text-[#FFFFFF] mt-0.5 tabular-nums">
          Court 2 at 19:00
        </p>
        <p className="text-[8.5px] text-[#A1A1AA]">
          60 min slot with 5-min 3DS grace
        </p>
      </div>

      <div className="my-1.5 border-t border-b border-[#27272A] py-2 flex flex-col gap-1.5 text-[9px] tabular-nums">
        <div className="flex justify-between">
          <span className="text-[#A1A1AA]">Visitor court lock</span>
          <span className="font-bold text-[#FFFFFF]">£26.00</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#A1A1AA]">3 joiner shares</span>
          <span className="font-bold text-[#0F9D8F]">+£19.50</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#A1A1AA]">Drop-out cutoff</span>
          <span className="font-semibold text-[#FFFFFF]">24h prior</span>
        </div>
        <div className="flex justify-between pt-1.5 border-t border-[#27272A]">
          <span className="text-[#F5F5F7] font-semibold">Net host cost</span>
          <span className="font-extrabold text-[#EA580C]">£6.50</span>
        </div>
      </div>

      <p className="text-[8px] text-[#A1A1AA] leading-snug">
        Reimbursed automatically to host card or Club Credit Wallet at cutoff.
      </p>

      <div className="pt-1.5">
        <div className="w-full py-1.5 rounded-full bg-[#EA580C] text-[#111113] text-center text-[9.5px] font-bold tabular-nums">
          Pay £26.00 and Open Game
        </div>
        <div className="w-12 h-[3px] rounded-full bg-[#FFFFFF]/25 mx-auto mt-2" />
      </div>
    </div>
  );
}

export function MobileGameDetailPreview() {
  const players = [
    { name: "Sam H.", role: "Host", level: "Level 4", reliability: "98%" },
    { name: "Priya K.", role: "Paid £6.50", level: "Level 4", reliability: "95%" },
    { name: "Tom B.", role: "Paid £6.50", level: "Level 5", reliability: "100%" },
  ];

  return (
    <div className="w-full h-full bg-[#F5F5F7] text-[#111113] flex flex-col justify-between px-2.5 pt-1 pb-2.5 select-none text-left overflow-hidden">
      <PhoneStatusBar />

      <div className="mt-1">
        <div className="flex items-center justify-between text-[8px] font-bold uppercase tracking-wider">
          <span className="text-[#52525B]">Open Doubles</span>
          <span className="text-[#0F9D8F]">COURT PAID</span>
        </div>
        <p className="text-[12px] font-extrabold tracking-tight text-[#111113] mt-0.5 tabular-nums">
          Thu 19:00 to 20:00
        </p>
        <p className="text-[8.5px] text-[#52525B]">
          UK Levels 4 to 5 (Peer Verified)
        </p>
      </div>

      <div className="my-1 flex flex-col border-t border-[#E2E2E4]">
        {players.map((p) => (
          <div
            key={p.name}
            className="flex items-center justify-between py-1.5 border-b border-[#E2E2E4] text-[8.5px] tabular-nums"
          >
            <div>
              <p className="font-bold text-[#111113] leading-tight">{p.name}</p>
              <p className="text-[#52525B] text-[8px]">{p.role}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-[#111113] leading-tight">{p.level}</p>
              <p className="text-[#0F9D8F] text-[8px]">Rel. {p.reliability}</p>
            </div>
          </div>
        ))}
        <div className="flex items-center justify-between py-1.5 border-b border-[#E2E2E4] text-[8.5px] tabular-nums">
          <div>
            <p className="font-bold text-[#EA580C] leading-tight">Spot 4 Open</p>
            <p className="text-[#52525B] text-[8px]">Pay share upfront</p>
          </div>
          <span className="font-extrabold text-[#111113]">£6.50</span>
        </div>
      </div>

      <div className="pt-1">
        <div className="w-full py-1.5 rounded-full bg-[#18181B] text-[#FFFFFF] text-center text-[9.5px] font-bold tabular-nums">
          Claim Spot 4 for £6.50
        </div>
        <div className="w-12 h-[3px] rounded-full bg-[#111113]/20 mx-auto mt-2" />
      </div>
    </div>
  );
}
