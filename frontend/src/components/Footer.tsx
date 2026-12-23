import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white px-6 pb-10 text-black lg:px-10">
      <div className="mavii_wrap">
        <div className="grid gap-10 rounded-b-[22px] bg-[#c5151b] p-8 text-[#100e0e] sm:p-10 lg:grid-cols-2 lg:p-12">
          <div>
            <p className="border-t border-black/35 pt-3 text-xs font-bold uppercase tracking-[0.06em] text-white/85">
              Projects Done
            </p>
            <p className="mt-4 font-['ArizonaFlare'] text-7xl font-light leading-none lg:text-8xl">
              23+
            </p>
          </div>
          <div>
            <p className="border-t border-black/35 pt-3 text-xs font-bold uppercase tracking-[0.06em] text-white/85">
              Location
            </p>
            <p className="mt-4 font-['ArizonaFlare'] text-5xl font-light leading-none sm:text-6xl lg:text-7xl">
              Pune, India
            </p>
          </div>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
          <div>
            <h4 className="mb-4 text-xs font-normal tracking-[0.04em] text-[#6e6e6e]">
              Get in touch
            </h4>
            <a
              href="tel:+919172354728"
              className="block text-sm leading-7 text-black transition-colors hover:text-[#0022FF]"
            >
              +91 91723 54728
            </a>
            <a
              href="mailto:shahid@maviimedia.com"
              className="block text-sm leading-7 text-black transition-colors hover:text-[#0022FF]"
            >
              shahid@maviimedia.com
            </a>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-normal tracking-[0.04em] text-[#6e6e6e]">
              Connect
            </h4>
            <Link
              href="https://www.facebook.com/maviimedia/"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm leading-7 text-black transition-colors hover:text-[#0022FF]"
            >
              Facebook
            </Link>
            <Link
              href="https://www.instagram.com/maviimedia/"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm leading-7 text-black transition-colors hover:text-[#0022FF]"
            >
              Instagram
            </Link>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-normal tracking-[0.04em] text-[#6e6e6e]">
              Location
            </h4>
            <a
              href="https://share.google/BwB3Me7JSQO5PNMnR"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm leading-7 text-black transition-colors hover:text-[#0022FF]"
            >
              Sterling Centre, 506, Camp
              <br />
              Pune, India
            </a>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-normal tracking-[0.04em] text-[#6e6e6e]">
              Policy
            </h4>
            <Link
              href="/privacy"
              className="block text-sm leading-7 text-black transition-colors hover:text-[#0022FF]"
            >
              Privacy Policy
            </Link>
          </div>
        </div>

        <div className="border-t border-black/10 pt-8 text-center">
          <p className="text-xs leading-6 text-black/60">
            © 2026 Maviimedia. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}