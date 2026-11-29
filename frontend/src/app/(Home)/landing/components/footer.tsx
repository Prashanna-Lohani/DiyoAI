import Image from "next/image";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

import type { SiteSettings } from "@/content";
import { NavAnchor } from "@/components/nav-link";

export function DashboardFiveFooter({ settings }: { settings: SiteSettings }) {
  const { contact, footer } = settings;
  const CONTACT_ITEMS = [
    { icon: FiMail, value: contact.email, href: `mailto:${contact.email}` },
    {
      icon: FiPhone,
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s/g, "")}`,
    },
    { icon: FiMapPin, value: contact.address, href: undefined },
  ].filter((item) => item.value);

  return (
    <footer
      id="cta"
      className="scroll-mt-24 border-t border-primary/20 bg-tint-3 px-6 py-12 md:px-8 md:py-16 lg:px-12"
    >
      <div className="mx-auto max-w-312">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <div className="mb-3.5 inline-block max-w-full">
              <Image
                src={settings.logo}
                alt="Diyo.ai"
                className={settings.logoDark ? "h-9 w-auto dark:hidden" : "h-9 w-auto"}
              />
              {settings.logoDark && (
                <Image
                  src={settings.logoDark}
                  alt="Diyo.ai"
                  className="hidden h-9 w-auto dark:block"
                />
              )}
            </div>
            <p className="max-w-64 text-sm text-muted-foreground">
              {footer.tagline}
            </p>

            <span className="mt-8 mb-3 block text-xs font-bold tracking-widest text-primary uppercase">
              {footer.contactHeading}
            </span>
            <ul className="flex flex-col gap-2.5">
              {CONTACT_ITEMS.map(({ icon: Icon, value, href }) => {
                const body = (
                  <>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                    >
                      <Icon className="size-4" />
                    </span>
                    <span className="text-sm text-foreground">{value}</span>
                  </>
                );
                return (
                  <li key={value}>
                    {href ? (
                      <a
                        href={href}
                        className="group flex items-center gap-3 transition-colors hover:text-primary"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="group flex items-center gap-3">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {settings.nav.filter((group) => group.items?.length).map((group) => (
            <div key={group.label}>
              <h2 className="mb-2 text-sm font-bold text-foreground md:mb-4">
                {group.label}
              </h2>
              {group.items?.map((link) => (
                <NavAnchor
                  key={link.label}
                  item={link}
                  className="block py-1.5 text-sm text-muted-foreground transition-colors hover:text-primary md:py-2"
                />
              ))}
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-between md:mt-14 gap-3 border-t border-primary/15 pt-6 text-sm text-muted-foreground">
          <span>© {new Date().getFullYear()} {footer.copyright}</span>
          <span>{footer.legal}</span>
        </div>
      </div>
    </footer>
  );
}
