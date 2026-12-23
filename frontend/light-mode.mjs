import { readFileSync, writeFileSync } from "node:fs";

const files = {
  "src/app/globals.css": [
    ["color-scheme: dark;", "color-scheme: light;"],
    ["--page-bg: #000000;", "--page-bg: #ffffff;"],
    ["--page-ink: #ffffff;", "--page-ink: #000000;"],
    ["--header-bg: #000000;", "--header-bg: #ffffff;"],
    ["--header-fg: #f2f2f2;", "--header-fg: #111111;"],
    ["--header-fg-muted: #ffffff;", "--header-fg-muted: #111111;"],
    ["--header-nav-fg: #ffffff;", "--header-nav-fg: #111111;"],
    ["--pp-bg: #000000;", "--pp-bg: #ffffff;"],
    ["--pp-bg-elev: #1a1b1b;", "--pp-bg-elev: #f4f4f4;"],
    ["--pp-text: #f2f2f2;", "--pp-text: #111111;"],
    ["--pp-muted: #a7a9ac;", "--pp-muted: #6e6e6e;"],
    ["--pp-divider: rgba(255,255,255,0.06);", "--pp-divider: rgba(0,0,0,0.08);"],
    ["--media-bg: #000000;", "--media-bg: #ffffff;"],
    ["--media-frame-color: #000000;", "--media-frame-color: #ffffff;"],
    ["--contact-bg: #000000;", "--contact-bg: #ffffff;"],
    ["--contact-text: #ffffff;", "--contact-text: #111111;"],
    ["--contact-border: #ffffff;", "--contact-border: rgba(0,0,0,0.15);"],
    ["--contact-accent: #ffffff;", "--contact-accent: #111111;"],
    ["--pp-border: rgba(255,255,255,.12);", "--pp-border: rgba(0,0,0,.12);"],
    ["background: linear-gradient(180deg, rgba(255,255,255,.02), rgba(255,255,255,0));", "background: #f4f4f4;"],
    ["border-bottom: 1px dashed rgba(255,255,255,.25);", "border-bottom: 1px dashed rgba(0,0,0,.25);"],
    ["--bc-bg: #000000;", "--bc-bg: #ffffff;"],
    ["--bc-text-muted: #a7a9ac;", "--bc-text-muted: #6e6e6e;"],
    ["--bc-text-active: #ffffff;", "--bc-text-active: #111111;"],
    ["--bc-separator: #ffffff33;", "--bc-separator: rgba(0,0,0,0.2);"],
    ["border-bottom: 1px solid rgba(255, 255, 255, 0.05);", "border-bottom: 1px solid rgba(0, 0, 0, 0.08);"],
    ["--cb-bg: #000000;", "--cb-bg: #ffffff;"],
    ["background: #111;", "background: #f4f4f4;"],
    [".ci-section {\n  background: #000000;\n  padding-block: 40px;\n  color: #ffffff;", ".ci-section {\n  background: #ffffff;\n  padding-block: 40px;\n  color: #000000;"],
    [".work-section {\n  background: #000000;", ".work-section {\n  background: #ffffff;"],
    ["border-bottom: 1px solid rgba(255, 255, 255, 0.1);", "border-bottom: 1px solid rgba(0, 0, 0, 0.1);"],
    ["background-color: #1a1a1a;", "background-color: #eeeeee;"],
    ["line-height: 1.2;\n  color: #ffffff;", "line-height: 1.2;\n  color: #000000;"],
    ["letter-spacing: 0.1em;\n  color: #ffffff;\n  margin: 0;", "letter-spacing: 0.1em;\n  color: #000000;\n  margin: 0;"],
  ],
  "src/app/layout.tsx": [
    ['themeColor: "#000000"', 'themeColor: "#ffffff"'],
    ['colorScheme: "dark"', 'colorScheme: "light"'],
  ],
  "src/app/page.tsx": [
    ['className="py-20 px-6 lg:px-10 text-white"', 'className="py-20 px-6 lg:px-10 text-black"'],
    ["border-white/10", "border-black/10"],
    ["font-light text-white tracking-tight", "font-light text-black tracking-tight"],
    ['className="bg-black py-6 text-center"', 'className="bg-white py-6 text-center"'],
    ["uppercase text-[#7d7d7d] mb-12", "uppercase text-black mb-12"],
    ["client-logo opacity-50", "client-logo brightness-0 opacity-50"],
  ],
  "src/app/about/page.tsx": [
    ["bg-black px-6 py-14 text-white", "bg-white px-6 py-14 text-black"],
    ["bg-white/[0.06]", "bg-black/[0.04]"],
    ["text-[#a7a9ac]", "text-[#6e6e6e]"],
    ["bg-white/15", "bg-black/15"],
    ["rounded-full bg-white lg:left-1/2", "rounded-full bg-black lg:left-1/2"],
    ["text-white/85", "text-black/85"],
    ["border-white/10", "border-black/10"],
    ["object-contain opacity-60", "object-contain brightness-0 opacity-60"],
  ],
  "src/app/loading.tsx": [
    ['backgroundColor: "#000000"', 'backgroundColor: "#ffffff"'],
    ['border: "4px solid #ffffff"', 'border: "4px solid #111111"'],
  ],
  "src/components/Header.tsx": [
    ['className="header__logo-img spin"', 'className="header__logo-img spin brightness-0"'],
  ],
  "src/components/Footer.tsx": [
    ["border-white/10 bg-black px-6 pb-10 text-white", "border-black/10 bg-white px-6 pb-10 text-black"],
    ["text-[#a7a9ac]", "text-[#6e6e6e]"],
    ["leading-7 text-white transition-colors", "leading-7 text-black transition-colors"],
    ["border-t border-white/10 pt-8", "border-t border-black/10 pt-8"],
    ["text-white/60", "text-black/60"],
  ],
  "src/components/FloatingBar.tsx": [
    ["bg-white/85", "bg-white/95"],
    ["border-white/50", "border-black/10"],
    ["border-white/60", "border-black/10"],
  ],
  "src/components/PopupForm.tsx": [
    ["bg-[#EBEBEB]", "bg-white"],
  ],
  "src/app/admin/login/page.tsx": [
    ["hover:bg-white hover:text-black", "hover:bg-black hover:text-__KEEP_WHITE__"],
    ["bg-red-950/40", "bg-red-50"],
    ["text-red-400", "text-red-600"],
    ["text-white/80", "text-black/80"],
    ["text-white/40", "text-black/40"],
    ["placeholder-white/20", "placeholder-black/30"],
    ["border-white/20", "border-black/20"],
    ["focus:border-white", "focus:border-black"],
    ["text-white", "text-black"],
    ["__KEEP_WHITE__", "white"],
  ],
  "src/app/admin/dashboard/ClientDashboard.tsx": [
    ["hover:bg-white hover:text-black", "hover:bg-black hover:text-__KEEP_WHITE__"],
    ["file:bg-white file:text-black", "file:bg-black file:text-__KEEP_WHITE__"],
    ["hover:file:bg-zinc-200", "hover:file:bg-zinc-700"],
    ["bg-white opacity-40", "bg-black opacity-40"],
    ["h-2 w-2 bg-white", "h-2 w-2 bg-black"],
    ["bg-[#0a0a0a]", "bg-[#f4f4f4]"],
    ["bg-white/5", "bg-black/5"],
    ["border-white/20", "border-black/20"],
    ["border-white/10", "border-black/10"],
    ["focus:border-white", "focus:border-black"],
    ["hover:border-white", "hover:border-black"],
    ["placeholder-white/30", "placeholder-black/30"],
    ["text-white/70", "text-black/70"],
    ["text-white/50", "text-black/50"],
    ["text-white/40", "text-black/40"],
    ["text-white/20", "text-black/20"],
    ["hover:text-white/80", "hover:text-black/80"],
    ["hover:text-white", "hover:text-black"],
    ["file:text-white", "file:text-black"],
    ["file:bg-zinc-800", "file:bg-zinc-200"],
    ["bg-black text-white", "bg-white text-black"],
    ["text-white", "text-black"],
    ["border-white", "border-black"],
    ["__KEEP_WHITE__", "white"],
  ],
  "public/manifest.json": [
    ['"background_color": "#000000"', '"background_color": "#ffffff"'],
    ['"theme_color": "#000000"', '"theme_color": "#ffffff"'],
    ['"MAVIIMEDA"', '"MAVIIMEDIA"'],
  ],
};

let missing = 0;
for (const [path, pairs] of Object.entries(files)) {
  let text = readFileSync(path, "utf8");
  for (const [from, to] of pairs) {
    if (!text.includes(from)) {
      console.log("NOT FOUND:", path, "->", from);
      missing++;
      continue;
    }
    text = text.split(from).join(to);
  }
  writeFileSync(path, text);
  console.log("DONE:", path);
}
console.log(missing === 0 ? "ALL REPLACEMENTS APPLIED" : missing + " replacements not found, check above");
