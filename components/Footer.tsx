import { site } from "@/lib/content";

export function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <span>{site.company}</span>
        <a className="footer-link" href="#top">
          ページ上部へ
        </a>
      </div>
    </footer>
  );
}
