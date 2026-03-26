export default function Footer() {
  return (
    <footer className="text-center py-8 px-5">
      <p className="text-text-tertiary text-xs font-semibold">
        <span className="text-wa-green font-bold">WhatsACM</span> · Tüm
        yazışmalar tamamen kurgusaldır.
      </p>
      <p className="text-text-tertiary/50 text-[10px] mt-2">
        <a
          href="https://github.com/theilgaz/whatsacm"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-wa-green transition-colors"
        >
          GitHub
        </a>
      </p>
    </footer>
  );
}
