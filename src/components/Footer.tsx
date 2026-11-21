export default function Footer() {
  return (
    <footer className="border-t border-[#2E333B] bg-[#191C20] py-8 text-[#9CA3AF]">
      <div className="mx-auto flex max-w-[1200px] flex-col sm:flex-row items-center justify-between gap-4 px-6 text-center sm:text-left">
        <p className="font-mono text-xs">
          © {new Date().getFullYear()} Alvin Satria Ghaza. Padang, Indonesia.
        </p>
        <p className="font-mono text-xs">
          D3 Teknik Komputer • Politeknik Negeri Padang
        </p>
      </div>
    </footer>
  );
}
