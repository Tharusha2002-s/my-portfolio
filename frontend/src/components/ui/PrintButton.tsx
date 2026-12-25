"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="min-h-12 bg-black px-7 text-[0.9375rem] font-medium text-white transition-colors hover:bg-[#3a3a3a]"
    >
      Print or save as PDF
    </button>
  );
}
