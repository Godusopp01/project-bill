export const TAB_COLORS: Record<string, string> = {
  "All BILL": "border-[#519BDD]",
  Paid: "border-[#22C55E]",
  Pending: "border-[#E5C02F]",
  Late: "border-[#FF0105]",
}
export const BADGE_COLORS: Record<string, string> = {
  "All BILL": "bg-[#85CBF0] text-[#519BDD]",
  Paid: "bg-[#38E84D8C]/50 text-[#2DA849]",
  Pending: "bg-[#E5C02F66]/40 text-[#EC780CAD]/50",
  Late: "bg-[#FF010524]/75 text-[#FF0105]",
  
}
export const BG_STATUS: Record<string, string> = {
  Paid: "bg-[#2DA84987] text-[#13802C]",
  Pending: "bg-[#E5C02F80] text-[#B6B644]",
  Pend: "bg-[#E5C02F80] text-[#B6B644]",
  Late: "bg-[#A82D2D87] text-[#9C191B]",
  Draft: "bg-[#D9D9D9] text-[#6E6666]",
  REJECT: "bg-[#E3ABAB] text-[#FF00006B] ",
  Checking: "bg-[#9AF6BC] text-[#22C55E] "
}
export const TextColor_STATUS: Record<string, string> = {
  REJECT: " text-[#FF0105]",
  Checking: "text-[#22C55E]",
}

export const TextTab_STATUS: Record<string, string> = {
  "All BILL": "All BILL",
  Paid: "จ่ายแล้ว (Paid)",
  Pending: "กำลังดำเนินการ (Pending)",
  Late: "ล่าช้า (Lated)",
}
export const Text_STATUS: Record<string, string> = {
  "All BILL": "All BILL",
  Paid: "Paid",
  Pending: "Pend",
  Late: "Late",
}
