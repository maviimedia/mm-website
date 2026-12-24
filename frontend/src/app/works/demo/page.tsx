"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  RiArrowRightUpLine,
  RiFacebookFill,
  RiInstagramLine,
  RiLinkedinFill,
  RiPlayFill,
} from "@remixicon/react";

function Slot({ label, ratio = "aspect-[16/9]" }: { label: string; ratio?: string }) {
  return (
    <div
      className={`flex w-full min-w-0 items-center justify-center overflow-hidden bg-[#f4f4f4] ${ratio}`}
    >
      <span className="ci-label !mb-0 px-4 text-center">{label}</span>
    </div>
  );
}

function CenterLabel({ children }: { children: string }) {
  return <h2 className="wrk-label text-center">{children}</h2>;
}

function WebsitePreview() {
  const frameRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const inner = innerRef.current;
    if (!frame || !inner) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = performance.now();
    let phase: "waitTop" | "down" | "waitBottom" | "up" = "waitTop";
    let phaseTime = 0;
    let distance = 0;

    const measure = () => {
      distance = Math.max(0, inner.scrollHeight - frame.clientHeight);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(inner);

    const easeInOut = (t: number) =>
      t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

    const tick = (now: number) => {
      const delta = Math.min(now - last, 50);
      last = now;
      phaseTime += delta;

      const downDuration = Math.max(6000, distance * 9);
      const upDuration = 2200;

      if (phase === "waitTop" && phaseTime >= 900) {
        phase = "down";
        phaseTime = 0;
      } else if (phase === "down" && phaseTime >= downDuration) {
        phase = "waitBottom";
        phaseTime = 0;
      } else if (phase === "waitBottom" && phaseTime >= 1400) {
        phase = "up";
        phaseTime = 0;
      } else if (phase === "up" && phaseTime >= upDuration) {
        phase = "waitTop";
        phaseTime = 0;
      }

      let y = 0;
      if (phase === "down") {
        y = distance * easeInOut(Math.min(phaseTime / downDuration, 1));
      } else if (phase === "waitBottom") {
        y = distance;
      } else if (phase === "up") {
        y = distance * (1 - easeInOut(Math.min(phaseTime / upDuration, 1)));
      }
      inner.style.transform = `translate3d(0, ${-y}px, 0)`;

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={frameRef}
      aria-hidden="true"
      className="pointer-events-none mx-auto h-[62vh] max-h-[640px] min-h-[400px] w-full select-none overflow-hidden"
    >
      <div ref={innerRef} className="will-change-transform">
        <Slot label="Website Home" ratio="aspect-[16/10]" />
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <Slot label="Home Section" ratio="aspect-[4/3]" />
          <Slot label="Home Section" ratio="aspect-[4/3]" />
        </div>
        <Slot label="Website Home" ratio="aspect-[16/10]" />
        <Slot label="Home Section" ratio="aspect-[21/9]" />
        <Slot label="Website Home" ratio="aspect-[16/10]" />
      </div>
    </div>
  );
}

export default function WorkDemoPage() {
  return (
    <main className="overflow-x-clip bg-white text-black">
      <nav id="breadcrumb" className="bc-container !border-b-0 px-6 lg:px-10">
        <div className="mavii_wrap">
          <ol className="bc-list">
            <li className="bc-item">
              <Link href="/works" className="bc-link">
                work
              </Link>
            </li>
            <li className="bc-item">
              <span className="bc-current">edforce</span>
            </li>
          </ol>
        </div>
      </nav>

      <section id="client-info" className="ci-section px-6 lg:px-10">
        <div className="mavii_wrap">
          <header className="ci-header">
            <div className="ci-title-wrapper !mb-12 flex-col !items-start !gap-4 sm:flex-row sm:!items-center sm:!gap-5">
              <h1 className="ci-main-title">EDFORCE</h1>
              <span className="ci-pill !border-0">Education</span>
            </div>
          </header>

          <div className="ci-grid md:grid-cols-3! md:gap-10!">
            <div className="ci-col min-w-0">
              <div className="ci-group">
                <span className="ci-label">Client</span>
                <p className="ci-value">EDFORCE</p>
              </div>
              <div className="ci-group">
                <span className="ci-label">Type of Client</span>
                <p className="ci-value">Education Institute</p>
              </div>
              <div className="ci-group">
                <span className="ci-label">Services</span>
                <p className="ci-value">CRM, Website, Branding</p>
              </div>
            </div>

            <div className="ci-col min-w-0">
              <div className="ci-group">
                <span className="ci-label">Brief</span>
                <p className="ci-value">
                  Admissions and student records were managed across separate
                  tools and registers.
                </p>
              </div>
              <div className="ci-group">
                <span className="ci-label">The Big Idea</span>
                <p className="ci-value">
                  One system for the complete admission journey, from enquiry
                  to enrolment.
                </p>
              </div>
            </div>

            <div className="ci-col min-w-0">
              <div className="ci-group">
                <span className="ci-label">Result</span>
                <p className="ci-value">
                  The team now works from a single dashboard built around
                  their daily process.
                </p>
              </div>
              <div className="ci-group">
                <span className="ci-label">Year</span>
                <p className="ci-value">2026</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-6 sm:justify-start sm:gap-8">
            <div className="flex h-14 w-32 shrink-0 items-center justify-center bg-[#f4f4f4] sm:w-36">
              <span className="ci-label !mb-0">Brand Logo</span>
            </div>
            <div className="flex flex-col items-end gap-3 sm:flex-row sm:items-center sm:gap-6">
            <a
              href="#"
              className="inline-flex items-center gap-1 text-sm font-medium tracking-wider text-[#0022FF]"
            >
              Visit Website
              <RiArrowRightUpLine size={16} className="shrink-0" />
            </a>
            <div className="flex items-center gap-4">
              <a href="#" aria-label="Instagram" className="text-black">
                <RiInstagramLine size={20} />
              </a>
              <a href="#" aria-label="Facebook" className="text-black">
                <RiFacebookFill size={20} />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-black">
                <RiLinkedinFill size={20} />
              </a>
            </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:gap-14">
            <Slot label="Photo With Client" ratio="aspect-[4/3]" />
            <div className="min-w-0">
              <span className="ci-label">Client Review</span>
              <p className="ci-value">
                The client&apos;s own words will appear here.
              </p>
              <p className="ci-value" style={{ marginTop: 24 }}>Client Name</p>
              <p className="ci-value text-[#6e6e6e]">Designation, EDFORCE</p>
              <div className="mt-6 flex items-center gap-4">
                <a href="#" aria-label="Client Instagram" className="text-black">
                  <RiInstagramLine size={20} />
                </a>
                <a href="#" aria-label="Client LinkedIn" className="text-black">
                  <RiLinkedinFill size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="work-section px-6 !py-10 text-center lg:px-10 lg:!py-14">
        <div className="mavii_wrap">
          <CenterLabel>WEBSITE</CenterLabel>
          <div className="mt-8 lg:mt-10">
            <WebsitePreview />
          </div>
        </div>
      </section>

      <section className="work-section px-6 !py-10 text-center lg:px-10 lg:!py-14">
        <div className="mavii_wrap">
          <CenterLabel>PRODUCT</CenterLabel>
          <div className="mt-8 flex flex-col items-center gap-5 lg:mt-10 lg:gap-8">
            <Slot label="Product Banner" />
            <div className="wrk-grid w-full">
              <div className="wrk-item">
                <Slot label="Product Image" ratio="aspect-[16/10] sm:aspect-[4/3]" />
              </div>
              <div className="wrk-item">
                <Slot label="Product Image" ratio="aspect-[16/10] sm:aspect-[4/3]" />
              </div>
            </div>
            <div className="relative w-full">
              <Slot label="" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0022FF] text-white">
                  <RiPlayFill size={26} />
                </span>
              </span>
            </div>
            <p className="ci-value max-w-xl text-center">
              Product information will appear here.
            </p>
          </div>
        </div>
      </section>

      <section className="work-section px-6 !py-10 text-center lg:px-10 lg:!py-14">
        <div className="mavii_wrap">
          <CenterLabel>BRANDING ASSETS</CenterLabel>
          <div className="mt-8 flex flex-col items-center gap-5 lg:mt-10 lg:gap-8">
            <Slot label="Branding Asset" />
            <div className="wrk-grid w-full">
              <div className="wrk-item">
                <Slot label="Branding Asset" ratio="aspect-[16/10] sm:aspect-[4/3]" />
              </div>
              <div className="wrk-item">
                <Slot label="Branding Asset" ratio="aspect-[16/10] sm:aspect-[4/3]" />
              </div>
            </div>
            <Slot label="Branding Asset" />
          </div>
        </div>
      </section>

      <section className="work-section px-6 !pt-10 !pb-16 text-center lg:px-10 lg:!pt-14 lg:!pb-24">
        <div className="mavii_wrap">
          <CenterLabel>LICENSE AGREEMENT</CenterLabel>
          <div className="flex justify-center pt-8 lg:pt-10">
            <p className="ci-value max-w-[672px] text-center">
              This project was built under a license agreement between
              Maviimedia and EDFORCE. We agreed to design and develop the CRM,
              website and branding for EDFORCE, and EDFORCE holds the license
              to use the complete product for its institute operations. The
              design, code and brand assets delivered under this agreement
              belong to this project, and our team continues to support the
              product as agreed with the client.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
