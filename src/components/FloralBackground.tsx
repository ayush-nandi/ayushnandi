"use client";

export default function FloralBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute -left-24 top-[-120px] h-[380px] w-[380px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(169,138,114,0.15) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute -right-24 bottom-[-120px] h-[420px] w-[420px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(143,112,89,0.12) 0%, transparent 72%)",
        }}
      />
    </div>
  );
}
