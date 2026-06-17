export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper-raised">
      <div
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-[12px] text-ink-faint"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        <span>PlanHub — a marketplace for planning research, designs &amp; proposals</span>
        <div className="flex gap-5">
          <span>Licensing</span>
          <span>Takedown requests</span>
          <span>Submission rules</span>
        </div>
      </div>
    </footer>
  );
}
