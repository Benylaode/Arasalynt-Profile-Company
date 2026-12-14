'use client';

import {
  type MouseEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { extractLocaleFromPathname, type Locale } from '@/lib/i18n/config';

const SCROLL_THRESHOLD = 40;

type NavItem = {
  name: string;
  href: string;
};

function ChevronDown({
  className = '',
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M3.5 6L8 10.5L12.5 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ButtonChevron() {
  return (
    <svg
      aria-hidden="true"
      className="h-[10px] w-[6px] shrink-0"
      viewBox="0 0 8 14"
      fill="none"
    >
      <path
        d="M1 1L7 7L1 13"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BrandLogo({
  overlay,
}: {
  overlay: boolean;
}) {
  return (
    <>
      <span className="hidden h-[46px] w-[170px] shrink-0 items-center gap-[8px] max-[1199px]:flex">
        <img
          src="/images/logos/logo_blue.svg"
          alt=""
          aria-hidden="true"
          className="h-[46px] w-[46px] shrink-0 object-contain"
        />
        <span className="whitespace-nowrap text-[27px] font-semibold leading-none tracking-[-0.045em] text-[#101010]">
          Arsalynk
        </span>
      </span>

      <span className="flex shrink-0 items-center gap-[4.25px] max-[1199px]:hidden">
        <span className="relative block h-[34px] w-[34px] shrink-0">
          <img
            src="/images/logos/logo.svg"
            alt=""
            aria-hidden="true"
            className={`
              absolute inset-0
              h-full w-full
              object-contain
              transition-[opacity,transform]
              duration-300 ease-out
              ${
                overlay
                  ? 'scale-100 opacity-100'
                  : 'pointer-events-none scale-[0.96] opacity-0'
              }
            `}
          />

          <img
            src="/images/logos/logo_blue.svg"
            alt=""
            aria-hidden="true"
            className={`
              absolute inset-0
              h-full w-full
              object-contain
              transition-[opacity,transform]
              duration-300 ease-out
              ${
                overlay
                  ? 'pointer-events-none scale-[0.96] opacity-0'
                  : 'scale-100 opacity-100'
              }
            `}
          />
        </span>

        <span
          className={`
            relative
            -translate-y-[0.5px]
            whitespace-nowrap
            text-[19px]
            font-semibold
            leading-none
            tracking-[-0.035em]
            transition-colors duration-300
            ${
              overlay
                ? 'text-white'
                : 'text-[#3D3D3D]'
            }
          `}
        >
          Arsalynk
        </span>
      </span>
    </>
  );
}

function ActiveIndicator({
  active,
}: {
  active: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`
        absolute bottom-[9px] left-0
        h-px
        bg-current
        transition-all duration-200
        ${
          active
            ? 'w-full opacity-100'
            : 'w-0 opacity-0'
        }
      `}
    />
  );
}

function DesktopNavLink({
  href,
  label,
  overlay,
  active,
}: {
  href: string;
  label: string;
  overlay: boolean;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`
        relative
        flex h-full items-center
        whitespace-nowrap
        text-[13px]
        font-normal
        leading-none
        no-underline
        transition-colors duration-200
        hover:text-[#1A3E9E]
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#E6FF2A]
        focus-visible:ring-offset-3
        ${
          overlay
            ? 'text-[#F7F7F7]'
            : 'text-[#101010]'
        }
      `}
    >
      {label}
    </Link>
  );
}

function LanguageSwitcherPill({
  locale,
  onSelect,
  overlay,
  switchToEnLabel,
  switchToIdLabel,
  groupLabel,
  mobile = false,
}: {
  locale: Locale;
  onSelect: (locale: Locale) => void;
  overlay: boolean;
  switchToEnLabel: string;
  switchToIdLabel: string;
  groupLabel: string;
  mobile?: boolean;
}) {
  if (mobile) {
    return (
      <div
        role="group"
        aria-label={groupLabel}
        className="inline-flex h-[34px] shrink-0 items-center rounded-full border border-black/10 bg-black/[0.04] p-[3px]"
      >
        <button
          type="button"
          onClick={() => onSelect('en')}
          aria-pressed={locale === 'en'}
          aria-label={switchToEnLabel}
          className={`h-[28px] min-w-[34px] cursor-pointer rounded-full border-0 px-[9px] text-[11px] font-semibold tracking-[0.04em] transition-all duration-200 ${
            locale === 'en'
              ? 'bg-[#1A3E9E] text-white shadow-sm'
              : 'bg-transparent text-[#4F4F4F] hover:text-[#101010]'
          }`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={() => onSelect('id')}
          aria-pressed={locale === 'id'}
          aria-label={switchToIdLabel}
          className={`h-[28px] min-w-[34px] cursor-pointer rounded-full border-0 px-[9px] text-[11px] font-semibold tracking-[0.04em] transition-all duration-200 ${
            locale === 'id'
              ? 'bg-[#1A3E9E] text-white shadow-sm'
              : 'bg-transparent text-[#4F4F4F] hover:text-[#101010]'
          }`}
        >
          ID
        </button>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={groupLabel}
      className={`inline-flex h-[36px] shrink-0 items-center rounded-full p-[3px] transition-colors duration-300 ${
        overlay
          ? 'border border-white/20 bg-white/10 backdrop-blur-md'
          : 'border border-black/10 bg-black/[0.04]'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect('en')}
        aria-pressed={locale === 'en'}
        aria-label={switchToEnLabel}
        className={`h-[30px] min-w-[34px] cursor-pointer rounded-full border-0 px-[10px] text-[11px] font-semibold tracking-[0.04em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6FF2A] ${
          locale === 'en'
            ? overlay
              ? 'bg-[#E6FF2A] text-[#101010] shadow-sm'
              : 'bg-[#1A3E9E] text-white shadow-sm'
            : overlay
              ? 'bg-transparent text-white/75 hover:text-white'
              : 'bg-transparent text-[#525252] hover:text-[#101010]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onSelect('id')}
        aria-pressed={locale === 'id'}
        aria-label={switchToIdLabel}
        className={`h-[30px] min-w-[34px] cursor-pointer rounded-full border-0 px-[10px] text-[11px] font-semibold tracking-[0.04em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6FF2A] ${
          locale === 'id'
            ? overlay
              ? 'bg-[#E6FF2A] text-[#101010] shadow-sm'
              : 'bg-[#1A3E9E] text-white shadow-sm'
            : overlay
              ? 'bg-transparent text-white/75 hover:text-white'
              : 'bg-transparent text-[#525252] hover:text-[#101010]'
        }`}
      >
        ID
      </button>
    </div>
  );
}

function IconInstagram() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function IconLinkedin() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28z" />
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm3 8h-1.35c-.538 0-.65.221-.65.778v1.222h2l-.209 2h-1.791v7h-3v-7h-2v-2h2v-2.308c0-1.769.931-2.692 3.029-2.692 1.005 0 1.971.074 1.971.074v2.926z" />
    </svg>
  );
}

function DropdownCardModal({
  title,
  isOpen,
  onClose,
  children,
  titleHref,
  size = 'about',
}: {
  title: string;
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  titleHref?: string;
  size?: 'about' | 'insight' | 'business';
}) {
  if (!isOpen) return null;

  const panelPadding = size === 'business' ? '64px 64px 36px' : '80px 64px 28px';
  const footerSpacing = size === 'business' ? 48 : size === 'insight' ? 96 : 132;

  return (
    <>
      <div
        className="fixed inset-0 z-[98] bg-transparent"
        onClick={onClose}
      />

      <div
        className="
          fixed top-[90px] z-[99]
          left-1/2 w-full max-w-[1920px] -translate-x-1/2
          px-[clamp(24px,13.333vw,256px)]
          transition-all duration-300 ease-out
          animate-in fade-in zoom-in-95
        "
      >
        <div
          className={`
            relative
            flex h-fit w-full flex-col
            max-h-[calc(100vh-108px)]
            overflow-y-auto
            rounded-[14px]
            border border-black/[0.04]
            bg-[#F7F7F7]
            shadow-[0_20px_65px_rgba(0,0,0,0.14)]
          `}
          style={{ padding: panelPadding }}
        >
          {titleHref ? (
            <Link
              href={titleHref}
              onClick={onClose}
              className="
                group flex w-[80%] items-center justify-between
                font-heading
                text-[clamp(64px,4.167vw,80px)]
                font-medium
                leading-none
                tracking-[-0.02em]
                text-[#4F4F4F]
                transition-colors
                hover:text-[#1A3E9E]
                focus-visible:text-[#1A3E9E]
              "
              style={{ marginBottom: 44 }}
            >
              <span>{title}</span>
              <span className="translate-x-[-8px] scale-[1.35] text-[#1A3E9E] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                <ButtonChevron />
              </span>
            </Link>
          ) : (
            <h2
              className="
                font-heading
                text-[clamp(64px,4.167vw,80px)]
                font-medium
                leading-none
                tracking-[-0.02em]
                text-[#4F4F4F]
              "
              style={{ marginBottom: 44 }}
            >
              {title}
            </h2>
          )}

          <div className="flex border-l border-[#D6D6D6] pl-[52px]">
            {children}
          </div>

          <div className="flex items-center justify-between" style={{ marginTop: footerSpacing }}>
            <span className="font-body text-[15px] font-normal text-[#838383]">
              © 2026 PT Sinergi Muda Arsa
            </span>

            <div className="flex items-center gap-[40px] pr-[32px] text-[#838383] [&_svg]:h-[21px] [&_svg]:w-[21px]">
              <a
                href="https://www.instagram.com/arsalynk?igsh=am8xZ3FpMncweXYz"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="transition-colors hover:text-[#1A3E9E]"
              >
                <IconInstagram />
              </a>
              <a
                href="https://www.linkedin.com/company/arsalynk-group/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="transition-colors hover:text-[#1A3E9E]"
              >
                <IconLinkedin />
              </a>
              <a
                href="https://www.facebook.com/share/1bbYtBuoUd/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="transition-colors hover:text-[#1A3E9E]"
              >
                <IconFacebook />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function SimpleDropdown({
  id,
  label,
  href,
  title,
  links,
  overlay,
  active,
  activeDropdown,
  setActiveDropdown,
}: {
  id: string;
  label: string;
  href: string;
  title: string;
  links: NavItem[];
  overlay: boolean;
  active: boolean;
  activeDropdown: string | null;
  setActiveDropdown: (id: string | null) => void;
}) {
  const isOpen = activeDropdown === id;

  return (
    <div className="relative flex h-full items-center gap-[4px]">
      <Link
        href={href}
        onClick={() => setActiveDropdown(null)}
        aria-current={active ? 'page' : undefined}
        className={`
          relative
          flex h-full items-center
          whitespace-nowrap
          text-[13px]
          font-normal
          leading-none
          no-underline
          transition-colors duration-200
          hover:text-[#1A3E9E]
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-[#E6FF2A]
          focus-visible:ring-offset-3
          ${overlay ? 'text-[#F7F7F7]' : 'text-[#101010]'}
        `}
      >
        {label}
        <ActiveIndicator active={active} />
      </Link>

      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setActiveDropdown(isOpen ? null : id);
        }}
        aria-label={`Toggle ${label} menu`}
        aria-expanded={isOpen}
        className={`
          flex h-[24px] w-[20px] items-center justify-center
          border-0 bg-transparent
          cursor-pointer
          transition-colors duration-200
          hover:text-[#1A3E9E]
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-[#E6FF2A]
          ${overlay ? 'text-[#F7F7F7]' : 'text-[#101010]'}
        `}
      >
        <ChevronDown
          className={`
            shrink-0
            transition-transform duration-200
            ${isOpen ? 'rotate-180' : ''}
          `}
        />
      </button>

      <DropdownCardModal
        title={title}
        titleHref={href}
        isOpen={isOpen}
        onClose={() => setActiveDropdown(null)}
        size={id === 'insight' ? 'insight' : 'about'}
      >
        <div className="flex w-full flex-col gap-[22px]">
          {links.map((link) => (
            <Link
              key={`${id}-${link.name}-${link.href}`}
              href={link.href}
              onClick={() => setActiveDropdown(null)}
              className="
                group flex w-[80%] items-center justify-between
                font-heading
                text-[32px]
                font-medium
                leading-[1.3]
                text-[#747474]
                no-underline
                transition-all duration-200
                hover:translate-x-1.5
                hover:text-[#1A3E9E]
                focus-visible:outline-none
                focus-visible:text-[#1A3E9E]
              "
            >
              <span>{link.name}</span>
              <span className="translate-x-[-6px] scale-[1.35] text-[#1A3E9E] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                <ButtonChevron />
              </span>
            </Link>
          ))}
        </div>
      </DropdownCardModal>
    </div>
  );
}

function BusinessDropdown({
  label,
  categoryLabel,
  columns,
  mediaItems,
  overlay,
  active,
  activeDropdown,
  setActiveDropdown,
}: {
  label: string;
  categoryLabel: string;
  columns: { category: string; items: NavItem[] }[];
  mediaItems: NavItem[];
  overlay: boolean;
  active: boolean;
  activeDropdown: string | null;
  setActiveDropdown: (id: string | null) => void;
}) {
  const isOpen = activeDropdown === 'business';

  return (
    <div className="relative flex h-full items-center gap-[4px]">
      <Link
        href="/our-solution"
        onClick={() => setActiveDropdown(null)}
        aria-current={active ? 'page' : undefined}
        className={`
          relative
          flex h-full items-center
          whitespace-nowrap
          text-[13px]
          font-normal
          leading-none
          no-underline
          transition-colors duration-200
          hover:text-[#1A3E9E]
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-[#E6FF2A]
          focus-visible:ring-offset-3
          ${overlay ? 'text-[#F7F7F7]' : 'text-[#101010]'}
        `}
      >
        {label}
        <ActiveIndicator active={active} />
      </Link>

      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setActiveDropdown(isOpen ? null : 'business');
        }}
        aria-label={`Toggle ${label} menu`}
        aria-expanded={isOpen}
        className={`
          flex h-[24px] w-[20px] items-center justify-center
          border-0 bg-transparent
          cursor-pointer
          transition-colors duration-200
          hover:text-[#1A3E9E]
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-[#E6FF2A]
          ${overlay ? 'text-[#F7F7F7]' : 'text-[#101010]'}
        `}
      >
        <ChevronDown
          className={`
            shrink-0
            transition-transform duration-200
            ${isOpen ? 'rotate-180' : ''}
          `}
        />
      </button>

      <DropdownCardModal
        title={label}
        titleHref="/our-solution"
        isOpen={isOpen}
        onClose={() => setActiveDropdown(null)}
        size="business"
      >
        <div className="grid w-full grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-x-[56px]">
          <div>
            {columns.map((column) => (
              <div key={column.category} className="mb-7 last:mb-0">
                <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.14em] text-[#9A9A9A]">
                  {column.category}
                </p>
                {column.items.map((item) => (
                  <Link
                    key={`${column.category}-${item.name}-${item.href}`}
                    href={item.href}
                    onClick={() => setActiveDropdown(null)}
                    className="
                      group flex w-[80%] items-center justify-between py-[6px]
                      font-heading
                      text-[24px]
                      font-medium
                      leading-[1.3]
                      text-[#747474]
                      no-underline
                      transition-all duration-200
                      hover:translate-x-1.5
                      hover:text-[#1A3E9E]
                    "
                  >
                    <span>{item.name}</span>
                    <span className="translate-x-[-6px] scale-[1.35] text-[#1A3E9E] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                      <ButtonChevron />
                    </span>
                  </Link>
                ))}
              </div>
            ))}
          </div>

          <div>
            <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.14em] text-[#9A9A9A]">
              {categoryLabel}
            </p>

            <div className="flex flex-col gap-1.5">
              {mediaItems.map((item) => (
                <Link
                  key={`${categoryLabel}-${item.name}-${item.href}`}
                  href={item.href}
                  onClick={() => setActiveDropdown(null)}
                  className="
                    group flex w-[80%] items-center justify-between py-[6px]
                    font-heading
                    text-[24px]
                    font-medium
                    leading-[1.3]
                    text-[#747474]
                    no-underline
                    transition-all duration-200
                    hover:translate-x-1.5
                    hover:text-[#1A3E9E]
                  "
                >
                  <span>{item.name}</span>
                  <span className="translate-x-[-6px] scale-[1.35] text-[#1A3E9E] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                    <ButtonChevron />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </DropdownCardModal>
    </div>
  );
}

function MobileAccordion({
  id,
  label,
  links,
  activeDropdown,
  setActiveDropdown,
  closeMenu,
}: {
  id: string;
  label: string;
  links: NavItem[];
  activeDropdown: string | null;
  setActiveDropdown: (value: string | null) => void;
  closeMenu: () => void;
}) {
  const isOpen = activeDropdown === id;

  return (
    <div className="border-b border-white/10">
      <button
        type="button"
        onClick={() => {
          setActiveDropdown(isOpen ? null : id);
        }}
        aria-expanded={isOpen}
        aria-controls={`mobile-${id}-content`}
        className="
          flex w-full
          items-center justify-between
          border-0
          bg-transparent
          py-[14px]
          text-left
          text-[17px]
          font-medium
          text-white
        "
      >
        {label}

        <ChevronDown
          className={`
            transition-transform duration-200
            ${isOpen ? 'rotate-180' : ''}
          `}
        />
      </button>

      <div
        id={`mobile-${id}-content`}
        className={`
          grid
          transition-[grid-template-rows,opacity]
          duration-[250ms]
          ${
            isOpen
              ? 'grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0'
          }
        `}
      >
        <div className="overflow-hidden">
          <div
            className="
              mb-[13px]
              flex flex-col
              border-l-2 border-[#E6FF2A]/50
              pl-[15px]
            "
          >
            {links.map((link) => (
              <Link
                key={`${id}-${link.name}-${link.href}`}
                href={link.href}
                onClick={closeMenu}
                className="
                  py-[8px]
                  text-[13px]
                  font-medium
                  text-white/65
                  no-underline
                  transition-colors
                  hover:text-[#1A3E9E]
                "
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const rawPathname = usePathname();
  const router = useRouter();
  const { locale, setLocale, t } = useLanguage();

  const { cleanPathname: pathname } = useMemo(
    () => extractLocaleFromPathname(rawPathname || '/'),
    [rawPathname]
  );

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const scrollFrameRef = useRef<number | null>(null);

  const isId = locale === 'id';

  const businessColumns = useMemo(
    () => [
      {
        category: isId ? 'SOLUSI KAMI' : 'OUR SOLUTION',
        items: [
          {
            name: isId ? 'Solusi Enterprise' : 'Enterprise Solution',
            href: '/our-solution/enterprise-solution',
          },
          {
            name: isId ? 'Integrasi Data & AI' : 'Data & AI Integration',
            href: '/our-solution/data-ai-integration',
          },
        ],
      },
    ],
    [isId]
  );

  const businessMediaItems = useMemo<NavItem[]>(
    () => [
      {
        name: isId ? 'Sistem Smart IoT' : 'Smart IOT System',
        href: '/our-solution/smart-iot-system',
      },
      {
        name: isId ? 'Pengembangan Digital' : 'Digital Development',
        href: '/our-solution/digital-development',
      },
    ],
    [isId]
  );

  const insightLinks = useMemo<NavItem[]>(
    () => [
      {
        name: isId ? 'Pemikiran Kepemimpinan' : 'Leadership Thoughts',
        href: '/insight-programs/leadership-thoughts',
      },
      {
        name: isId ? 'Studi Kasus' : 'Case Studies',
        href: '/insight-programs/case-studies',
      },
    ],
    [isId]
  );

  const businessLinksMobile = useMemo<NavItem[]>(
    () => [...businessColumns.flatMap((col) => col.items), ...businessMediaItems],
    [businessColumns, businessMediaItems]
  );

  const overlay = pathname === '/' && !isScrolled && activeDropdown === null;

  const isMountedRef = useRef(false);

  const readScrollPosition = useCallback(() => {
    if (scrollFrameRef.current !== null || !isMountedRef.current) return;

    scrollFrameRef.current = window.requestAnimationFrame(() => {
      if (!isMountedRef.current) return;
      const nextScrolled = window.scrollY > SCROLL_THRESHOLD;
      setIsScrolled((current) => (current === nextScrolled ? current : nextScrolled));
      scrollFrameRef.current = null;
    });
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    readScrollPosition();

    window.addEventListener('scroll', readScrollPosition, {
      passive: true,
    });

    return () => {
      isMountedRef.current = false;
      window.removeEventListener('scroll', readScrollPosition);
      if (scrollFrameRef.current !== null) {
        window.cancelAnimationFrame(scrollFrameRef.current);
        scrollFrameRef.current = null;
      }
    };
  }, [readScrollPosition]);

  const [prevPathname, setPrevPathname] = useState(rawPathname);
  if (prevPathname !== rawPathname) {
    setPrevPathname(rawPathname);
    setIsMobileOpen(false);
    setActiveDropdown(null);
  }

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;

      setIsMobileOpen(false);
      setActiveDropdown(null);
    };

    window.addEventListener('keydown', closeOnEscape);

    return () => {
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileOpen(false);
    setActiveDropdown(null);
  }, []);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      closeMobileMenu();

      if (sectionId === 'contact') {
        router.push('/contact-us');
        return;
      }

      if (pathname === '/') {
        const target = document.getElementById(sectionId);

        target?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });

        return;
      }

      router.push(`/#${sectionId}`);
    },
    [closeMobileMenu, pathname, router]
  );

  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== '/') return;

    event.preventDefault();
    scrollToSection('hero');
  };

  const routeIsActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }

    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <>
      <header
        role="banner"
        className={`
          fixed inset-x-0 top-0
          z-50
          h-[64px] max-[1199px]:h-[80px]
        `}
      >
        {/* Background putih */}
        <span
          aria-hidden="true"
          className={`
            absolute inset-0
            bg-[#F7F7F7]
            transition-opacity duration-300
            ${overlay ? 'opacity-0' : 'opacity-100'}
            max-[1199px]:!opacity-100
          `}
        />

        {/* Background navbar pada hero */}
        <span
          aria-hidden="true"
          className={`
            absolute inset-0
            bg-[linear-gradient(180deg,rgba(10,15,25,0.85)_0%,rgba(10,15,25,0.35)_55%,rgba(10,15,25,0)_100%)]
            transition-opacity duration-300
            ${overlay ? 'opacity-100' : 'opacity-0'}
            max-[1199px]:hidden
          `}
        />

        {/* Garis bawah navbar putih */}
        <span
          aria-hidden="true"
          className={`
            absolute inset-x-0 bottom-0
            h-px
            bg-black/[0.05]
            transition-opacity duration-300
            ${overlay ? 'opacity-0' : 'opacity-100'}
          `}
        />

        <div
          className="
            site-shell relative z-10
            grid h-full
            grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
            items-center
            px-0 max-[1199px]:grid-cols-[1fr_auto]
          "
        >
          {/* Logo */}
          <Link
            href="/"
            onClick={handleHomeClick}
            aria-label="Arsalynk home"
            className="
              block
              shrink-0
              justify-self-start
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#E6FF2A]
              focus-visible:ring-offset-3
            "
          >
            <BrandLogo overlay={overlay} />
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="
              hidden h-full
              shrink-0
              items-center
              justify-self-center
              gap-[clamp(1.25rem,1.6vw,1.95rem)]
              xl:flex
            "
          >
            <Link
              href="/"
              onClick={handleHomeClick}
              aria-current={routeIsActive('/') ? 'page' : undefined}
              className={`
                relative
                flex h-full items-center
                whitespace-nowrap
                text-[13px]
                font-normal
                leading-none
                no-underline
                transition-colors duration-200
                hover:text-[#1A3E9E]
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#E6FF2A]
                focus-visible:ring-offset-3
                ${overlay ? 'text-[#F7F7F7]' : 'text-[#101010]'}
              `}
            >
              {t.navbar.home}

              <ActiveIndicator active={routeIsActive('/')} />
            </Link>

            <DesktopNavLink
              href="/about-us"
              label={t.navbar.aboutUs}
              overlay={overlay}
              active={routeIsActive('/about-us')}
            />

            <BusinessDropdown
              label={t.navbar.ourSolution}
              categoryLabel={isId ? 'SOLUSI KAMI' : 'OUR SOLUTION'}
              columns={businessColumns}
              mediaItems={businessMediaItems}
              overlay={overlay}
              active={routeIsActive('/our-solution')}
              activeDropdown={activeDropdown}
              setActiveDropdown={setActiveDropdown}
            />

            <SimpleDropdown
              id="insight"
              label={t.navbar.insightPrograms}
              href="/insight-programs"
              title={t.navbar.insightPrograms}
              links={insightLinks}
              overlay={overlay}
              active={routeIsActive('/insight-programs')}
              activeDropdown={activeDropdown}
              setActiveDropdown={setActiveDropdown}
            />
          </nav>

          {/* Desktop Right Actions: Language Switcher + Contact Us */}
          <div className="hidden items-center justify-self-end gap-[12px] xl:flex">
            <LanguageSwitcherPill
              locale={locale}
              onSelect={setLocale}
              overlay={overlay}
              switchToEnLabel={t.navbar.switchToEn}
              switchToIdLabel={t.navbar.switchToId}
              groupLabel={t.navbar.languageLabel}
            />

            <Link
              href="/contact-us"
              className={`
                flex
                h-[40px]
                cursor-pointer
                shrink-0
                items-center
                gap-[11px]
                rounded-full
                border-0
                px-[20px]
                text-[12px]
                leading-none
                tracking-[0.01em]
                no-underline
                transition-[background-color,color,transform,box-shadow]
                duration-300
                hover:scale-[1.02]
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-offset-3
                ${
                  overlay
                    ? `
                      bg-[#E6FF2A]
                      font-semibold
                      text-[#101010]
                      shadow-[0_4px_13px_rgba(230,255,42,0.16)]
                      focus-visible:ring-[#E6FF2A]
                    `
                    : `
                      bg-[#1A3E9E]
                      font-medium
                      text-white
                      shadow-[0_4px_13px_rgba(26,62,158,0.16)]
                      focus-visible:ring-[#1A3E9E]
                    `
                }
              `}
            >
              {t.navbar.contactUs}
              <ButtonChevron />
            </Link>
          </div>

          {/* Mobile Controls: Language Switcher + Hamburger */}
          <div className="flex items-center justify-self-end gap-[10px] xl:hidden">
            <LanguageSwitcherPill
              locale={locale}
              onSelect={setLocale}
              overlay={false}
              switchToEnLabel={t.navbar.switchToEn}
              switchToIdLabel={t.navbar.switchToId}
              groupLabel={t.navbar.languageLabel}
              mobile
            />

            <button
              type="button"
              aria-label={
                isMobileOpen ? t.navbar.closeMenu : t.navbar.openMenu
              }
              aria-expanded={isMobileOpen}
              onClick={() => {
                setIsMobileOpen((current) => !current);
                setActiveDropdown(null);
              }}
              className="
                relative
                flex h-[40px] w-[40px]
                items-center justify-center
                border-0
                bg-transparent
              "
            >
              <span
                className={`
                  absolute
                  h-[2px] w-[23px] max-[1199px]:w-[32px]
                  rounded-full
                  transition-all
                  duration-[250ms]
                  ${
                    overlay
                      ? 'bg-white max-[1199px]:bg-[#101010]'
                      : 'bg-[#101010]'
                  }
                  ${
                    isMobileOpen
                      ? 'translate-y-0 rotate-45'
                      : '-translate-y-[6px]'
                  }
                `}
              />

              <span
                className={`
                  absolute
                  h-[2px] w-[23px] max-[1199px]:w-[32px]
                  rounded-full
                  transition-all
                  duration-[250ms]
                  ${
                    overlay
                      ? 'bg-white max-[1199px]:bg-[#101010]'
                      : 'bg-[#101010]'
                  }
                  ${isMobileOpen ? 'opacity-0' : 'opacity-100'}
                `}
              />

              <span
                className={`
                  absolute
                  h-[2px] w-[23px] max-[1199px]:w-[32px]
                  rounded-full
                  transition-all
                  duration-[250ms]
                  ${
                    overlay
                      ? 'bg-white max-[1199px]:bg-[#101010]'
                      : 'bg-[#101010]'
                  }
                  ${
                    isMobileOpen
                      ? 'translate-y-0 -rotate-45'
                      : 'translate-y-[6px]'
                  }
                `}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`
          fixed inset-x-0 bottom-0
          top-[80px]
          z-40
          overflow-y-auto
          bg-[#101010]
          px-[22px]
          pb-[25px]
          transition-[opacity,transform]
          duration-300
          xl:hidden
          ${
            isMobileOpen
              ? 'pointer-events-auto translate-y-0 opacity-100'
              : 'pointer-events-none -translate-y-[8px] opacity-0'
          }
        `}
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto max-w-[720px]"
        >
          <Link
            href="/"
            onClick={handleHomeClick}
            className="
              block
              border-b border-white/10
              py-[14px]
              text-[17px]
              font-medium
              text-white
              no-underline
            "
          >
            {t.navbar.home}
          </Link>

          <Link
            href="/about-us"
            onClick={closeMobileMenu}
            className="block border-b border-white/10 py-[14px] text-[17px] font-medium text-white no-underline"
          >
            {t.navbar.aboutUs}
          </Link>

          <MobileAccordion
            id="business"
            label={t.navbar.ourSolution}
            links={[
              {
                name: isId ? 'Lihat Solusi Kami' : 'View Our Solution',
                href: '/our-solution',
              },
              ...businessLinksMobile,
            ]}
            activeDropdown={activeDropdown}
            setActiveDropdown={setActiveDropdown}
            closeMenu={closeMobileMenu}
          />

          <MobileAccordion
            id="insight"
            label={t.navbar.insightPrograms}
            links={[
              {
                name: isId ? 'Lihat Wawasan & Program' : 'View Insight & Programs',
                href: '/insight-programs',
              },
              ...insightLinks,
            ]}
            activeDropdown={activeDropdown}
            setActiveDropdown={setActiveDropdown}
            closeMenu={closeMobileMenu}
          />

          <Link
            href="/contact-us"
            onClick={closeMobileMenu}
            className="
              mt-[25px]
              flex h-[44px] w-full
              items-center justify-between
              rounded-full
              border-0
              bg-[#E6FF2A]
              px-[20px]
              text-left
              text-[14px]
              font-semibold
              text-[#101010]
              no-underline
            "
          >
            {t.navbar.contactUs}
            <ButtonChevron />
          </Link>
        </nav>
      </div>
    </>
  );
}
