"use client";

import {
  Mail,
  Phone,
  ExternalLink,
  Calendar,
  FileText,
  Clock,
} from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl, getMailtoUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { InstagramIcon } from "@/components/InstagramIcon";
import { FocusPull } from "@/components/FocusPull";
import { Model3D } from "@/components/models/Model3D";

export function ContactContent() {
  return (
    <div className="pt-28 sm:pt-36 pb-24 min-h-screen relative">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex items-center justify-between gap-10">
        <div
          className="max-w-3xl space-y-4"
        >
          <h1 className="font-display text-5xl sm:text-7xl font-medium tracking-[-0.04em] text-ink/95 leading-[1.03]"><FocusPull>
            Let&apos;s Create Something{" "}
            <span className="text-gradient-amber">Amazing.</span>
          </FocusPull></h1>

          <p className="text-base sm:text-lg font-light text-ink/80 leading-relaxed">
            I&apos;m here and ready to turn your creative ideas into impactful
            visual content. Let&apos;s connect, discuss your vision, and bring
            your next project to life.
          </p>
        </div>
          <Model3D
            kind="clapper"
            className="hidden h-72 w-80 shrink-0 lg:block"
          />
        </div>

        {/* TOP ROW: Project Enquiry Form & Book a Strategy Call */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Project Enquiry Form */}
          <div
          >
            <div className="h-full group rounded-2xl">
              <div className="h-full rounded-2xl glass-amber-card p-7 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-ink/95">
                    Project Enquiry Form
                  </h2>
                  <p className="text-sm font-light text-ink/80 leading-relaxed">
                    Have a project in mind? Share your requirements and rough
                    budget. Fill out the brief so I can review your goals and
                    send you a tailored proposal.
                  </p>

                  <div className="rounded-xl border border-ink/15 bg-ink/[0.07] p-4 space-y-2 text-xs text-ink/80">
                    <div className="flex items-center gap-2 font-medium text-ink/90">
                      <FileText className="h-4 w-4 text-signal" />
                      <span>What to include in your brief:</span>
                    </div>
                    <ul className="space-y-1 pl-6 list-disc text-ink/80">
                      <li>Video format (Reels, YouTube, Promo, Posters)</li>
                      <li>Reference styles or inspiration links</li>
                      <li>Target timeline &amp; rough budget</li>
                    </ul>
                  </div>
                </div>

                <a
                  href={SITE_CONFIG.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative overflow-hidden w-full inline-flex items-center justify-center gap-2 rounded-full btn-amber px-6 py-3.5 text-sm font-semibold transition-all duration-300"
                >
                  <span className="relative">Start Your Project</span>
                  <ExternalLink className="relative h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Book a Strategy Call (Interactive IST Calendar) */}
          <div
          >
            <div className="h-full group rounded-2xl">
              <div className="relative h-full rounded-2xl glass-amber-card p-7 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-ink/95">
                    Book a Strategy Call
                  </h2>
                  <p className="text-sm font-light text-ink/80 leading-relaxed">
                    Let&apos;s jump on a focused 30-minute call to audit your
                    current content, plan hooks &amp; storytelling, and map out
                    our creative workflow.
                  </p>

                  <div className="rounded-xl border border-ink/15 bg-ink/[0.07] p-4 space-y-2 text-xs text-ink/80">
                    <div className="flex items-center gap-2 font-medium text-ink/90">
                      <Clock className="h-4 w-4 text-signal" />
                      <span>Evening Availability (IST)</span>
                    </div>
                    <p className="text-ink/85">
                      8:00 PM – 10:00 PM Indian Standard Time
                    </p>
                    <p className="text-ink/80">
                      30-minute slots • Request your time in the booking form
                    </p>
                  </div>
                </div>

                <a
                  href={SITE_CONFIG.strategyCallFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative overflow-hidden w-full inline-flex items-center justify-center gap-2 rounded-full btn-amber px-6 py-3.5 text-sm font-semibold transition-all duration-300"
                >
                  <Calendar className="relative h-4 w-4" />
                  <span className="relative">Book a Strategy Call</span>
                  <ExternalLink className="relative h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION (Below Book a Strategy Call): Direct Contact */}
        <div
          className="rounded-2xl glass-amber-card p-7 sm:p-8 space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-ink/95">
                Get in Touch
              </h2>
            </div>
            <p className="text-sm font-light text-ink/80 max-w-md">
              Reach out directly via WhatsApp, Instagram, phone call, or email
              for quick questions and custom quotes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Chat on WhatsApp */}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-4 text-sm font-bold text-[#052e16] hover:bg-[#20bd5a] transition-all"
            >
              <WhatsAppIcon className="relative h-5 w-5 shrink-0" />
              <span className="relative">Chat on WhatsApp</span>
            </a>

            {/* Instagram Direct Button */}
            <a
              href={SITE_CONFIG.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] px-5 py-4 text-sm font-bold text-[#ffffff] hover:opacity-95 transition-all"
            >
              <InstagramIcon className="relative h-5 w-5 shrink-0" />
              <span className="relative">Follow on Instagram</span>
            </a>

            {/* Direct Call */}
            <a
              href={SITE_CONFIG.phoneHref}
              className="group flex items-center gap-3 rounded-xl border border-ink/10 bg-ink/[0.03] px-4 py-3.5 text-sm font-medium text-ink hover:border-signal/50 hover:bg-ink/[0.06] transition-all"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg btn-amber">
                <Phone className="h-4 w-4" />
              </span>
              <span className="truncate group-hover:text-signal-text transition-colors">
                Call {SITE_CONFIG.phoneDisplay}
              </span>
            </a>

            {/* Email Me */}
            <a
              href={getMailtoUrl()}
              className="group flex items-center gap-3 rounded-xl border border-ink/10 bg-ink/[0.03] px-4 py-3.5 text-sm font-medium text-ink hover:border-signal/50 hover:bg-ink/[0.06] transition-all"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg btn-amber">
                <Mail className="h-4 w-4" />
              </span>
              <span className="truncate group-hover:text-signal-text transition-colors">
                {SITE_CONFIG.email}
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
