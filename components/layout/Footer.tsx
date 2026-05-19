"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, MapPin, ArrowUpRight } from "lucide-react";
import { LinkedInIcon, InstagramIcon } from "@/components/ui/SocialIcons";
import { SITE, NAV_LINKS } from "@/lib/data";

const footerLinks = [
  ...NAV_LINKS,
  { label: "Submit Your CV",  href: "/submit-cv"   },
  { label: "Submit a Role",   href: "/submit-role"  },
  { label: "Privacy Policy",  href: "/privacy"      },
  { label: "Terms of Service",href: "/terms"        },
];

const contactItems = [
  {
    icon: Phone,
    label: SITE.phone,
    href: `tel:${SITE.phone}`,
  },
  {
    icon: Mail,
    label: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp Us",
    href: `https://wa.me/${SITE.whatsapp.replace("+", "")}`,
    external: true,
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#111] dark:bg-[#080808] text-white border-t border-white/8 relative overflow-hidden">
      {/* Subtle gradient top accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0066FF]/40 to-transparent" />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#0066FF]/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* ── Brand column ── */}
          <div className="sm:col-span-2 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-5"
            >
              <Link href="/" className="inline-block">
                <div className="inline-block bg-white rounded-xl p-1.5 shadow-md hover:shadow-lg transition-shadow duration-200">
                  <Image
                    src="/logo.png"
                    alt="JOBKREATORS"
                    width={140}
                    height={48}
                    className="h-9 sm:h-10 w-auto object-contain"
                  />
                </div>
              </Link>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[#A1A1A6] text-sm leading-relaxed max-w-xs mb-5"
            >
              India&apos;s premium AI-powered recruitment and consultancy firm. Trusted by 242+
              companies across all industries. Headquartered in Agra since 2019.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[#0066FF] font-bold italic text-sm mb-6"
            >
              &ldquo;Hire smarter. Hire in 72 hours.&rdquo;
            </motion.p>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex gap-3"
            >
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/8 hover:bg-[#0066FF] transition-all duration-200 hover:scale-110 active:scale-95"
                aria-label="LinkedIn"
              >
                <LinkedInIcon size={15} />
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/8 hover:bg-gradient-to-br hover:from-[#F58529] hover:via-[#E1306C] hover:to-[#833AB4] transition-all duration-200 hover:scale-110 active:scale-95"
                aria-label="Instagram"
              >
                <InstagramIcon size={15} />
              </a>
            </motion.div>
          </div>

          {/* ── Navigation column ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <h3 className="text-xs font-bold text-white mb-5 tracking-[0.15em] uppercase">
              Navigation
            </h3>
            <ul className="space-y-3">
              {footerLinks.slice(0, 6).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-1.5 text-[#A1A1A6] text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={11}
                      className="opacity-0 group-hover:opacity-100 -translate-y-0.5 group-hover:-translate-y-1 transition-all duration-200"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── Contact column ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <h3 className="text-xs font-bold text-white mb-5 tracking-[0.15em] uppercase">
              Get in Touch
            </h3>
            <ul className="space-y-3.5">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="group flex items-start gap-2.5 text-[#A1A1A6] text-sm hover:text-white transition-colors duration-200"
                    >
                      <Icon size={14} className="mt-0.5 shrink-0 text-[#0066FF] group-hover:text-white transition-colors duration-200" />
                      <span className="break-all">{item.label}</span>
                    </a>
                  </li>
                );
              })}
              <li className="flex items-start gap-2.5 text-[#A1A1A6] text-sm">
                <MapPin size={14} className="mt-0.5 shrink-0 text-[#0066FF]" />
                <span>Agra, Uttar Pradesh, India</span>
              </li>
            </ul>

            {/* Hire Now CTA */}
            <a
              href={`https://wa.me/${SITE.whatsapp.replace("+", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-[#0066FF] text-white text-sm font-bold px-5 py-2.5 rounded-full hover:bg-[#004FCC] transition-all duration-200 shadow-lg shadow-[#0066FF]/30 hover:scale-[1.03] active:scale-[0.97]"
            >
              <MessageCircle size={13} />
              Hire Now
            </a>
          </motion.div>
        </div>

        {/* ── Divider ── */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/12 to-transparent my-10" />

        {/* ── Bottom bar ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#6E6E73] text-xs">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} JOBKREATORS Recruitment and Consultancy. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors duration-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
