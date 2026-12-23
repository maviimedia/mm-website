import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white px-6 pb-8 pt-12 text-black lg:px-10 lg:pt-14">
      <div className="mavii_wrap">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <img
              src="/maviimedia-logo.svg"
              alt="Maviimedia logo"
              style={{ height: "40px", width: "auto" }}
            />
            <p className="mt-6 text-2xl font-light leading-snug text-[#6e6e6e] lg:text-3xl">
              Have a project in mind?
              <br />
              We&rsquo;re ready to collaborate.
            </p>
          </div>
          <a
            href="mailto:shahid@maviimedia.com"
            className="text-lg font-medium text-black underline underline-offset-4 transition-colors hover:text-[#0022FF] lg:text-xl"
          >
            shahid@maviimedia.com
          </a>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:max-w-xl">
          <div>
            <h4 className="mb-4 text-xs font-normal tracking-[0.04em] text-[#6e6e6e]">
              Discover
            </h4>
            <Link
              href="/works"
              className="block text-sm leading-7 text-black transition-colors hover:text-[#0022FF]"
            >
              Work
            </Link>
            <Link
              href="/about"
              className="block text-sm leading-7 text-black transition-colors hover:text-[#0022FF]"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block text-sm leading-7 text-black transition-colors hover:text-[#0022FF]"
            >
              Contact
            </Link>
          </div>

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
              href="https://share.google/BwB3Me7JSQO5PNMnR"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm leading-7 text-black transition-colors hover:text-[#0022FF]"
            >
              Sterling Centre, 506, Camp, Pune
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-5 border-t border-black/10 pt-8 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-5">
            <Link
              href="https://www.instagram.com/maviimedia/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <img
                src="/instagram.svg"
                alt="Instagram"
                style={{ height: "20px", width: "20px" }}
              />
            </Link>
            <Link
              href="https://www.facebook.com/maviimedia/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <img
                src="/facebook.svg"
                alt="Facebook"
                style={{ height: "20px", width: "20px" }}
              />
            </Link>
          </div>
          <Link
            href="/privacy"
            className="text-sm text-black transition-colors hover:text-[#0022FF]"
          >
            Privacy Policy
          </Link>
          <p className="text-sm text-black/60">
            © 2026 Maviimedia. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}