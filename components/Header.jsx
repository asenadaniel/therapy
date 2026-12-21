// "use client";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { useState } from "react";
// import { Search, Menu, ChevronDown } from "lucide-react";

// const services = [
//   ["The Balanced Workplace Experience", "/services/business-coaching"],
//   ["DEI Trainings", "/services/dei-trainings"],
//   ["Online Courses", "/services/online-courses"],
// ];
// const links = [
//   ["Home", "/"], ["About Us", "/about-us"], ["My Books", "/my-books"],
//   ["Contact Us", "/contact-us"], ["Services", "/services", services],
//   ["Schedule", "/schedule"], ["Blog", "/blog"], ["Disclaimer", "/disclaimer"],
// ];

// export default function Header() {
//   const path = usePathname() || "/";
//   const [dd, setDd] = useState(false);
//   const [msub, setMsub] = useState(false);
//   const on = (href) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));
//   return <header className="site-header">
//     <div className="nav-wrap">
//       <Link href="/" className="brand" aria-label="The Healing Experience home">
//         <span className="brand-seal"><span>✳</span></span>
//         <span className="brand-script">The Healing Experience</span>
//       </Link>
//       <nav className="desktop-nav" aria-label="Main navigation">
//         {links.map(([label, href, children]) => children
//           ? <div key={href} className={`nav-dropdown${dd ? " open" : ""}`} onMouseEnter={() => setDd(true)} onMouseLeave={() => setDd(false)} onKeyDown={(e) => e.key === "Escape" && setDd(false)}>
//               <Link href={href} className={on(href) ? "active" : ""} onClick={() => setDd(false)}>{label}</Link>
//               <button type="button" className="dd-toggle" aria-label="Show services menu" aria-expanded={dd} onClick={() => setDd((v) => !v)}><span aria-hidden="true">▾</span></button>
//               <div className="dropdown-menu">{children.map(([l, h]) => <Link key={h} href={h} className={on(h) ? "active" : ""} onClick={() => setDd(false)}>{l}</Link>)}</div>
//             </div>
//           : <Link key={href} href={href} className={on(href) ? "active" : ""}>{label}</Link>)}
//       </nav>
//       <button className="search-button" aria-label="Search"><Search size={19}/></button>
//       <details className="mobile-menu"><summary aria-label="Open menu"><Menu size={23}/></summary>
//         <nav className="mobile-links">{links.map(([label, href, children]) => children
//           ? <div key={href} className="mobile-group">
//               <button type="button" className="mobile-parent" aria-expanded={msub} onClick={() => setMsub((v) => !v)}>{label} <span aria-hidden="true">{msub ? "▴" : "▾"}</span></button>
//               {msub && <div className="mobile-subs">
//                 <Link href={href} className="mobile-sub">All services</Link>
//                 {children.map(([l, h]) => <Link key={h} href={h} className="mobile-sub">{l}</Link>)}
//               </div>}
//             </div>
//           : <Link key={href} href={href}>{label}</Link>)}
//         </nav>
//       </details>
//     </div>
//   </header>;
// }

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Search, Menu, ChevronDown } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "My Books", href: "/my-books" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "The Balanced Workplace Experience",
        href: "/services/business-coaching",
      },
      {
        label: "DEI Trainings",
        href: "/services/dei-trainings",
      },
      {
        label: "Online Courses",
        href: "/services/online-courses",
      },
    ],
  },
  { label: "Schedule", href: "/schedule" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export default function Header() {
  const pathname = usePathname() || "/";

  const [desktopDropdown, setDesktopDropdown] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);

  const isActive = (href) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const closeMenus = () => {
    setDesktopDropdown(false);
    setMobileDropdown(false);
  };

  return (
    <header className="site-header">
      <div className="nav-wrap">

        {/* Logo */}
        <Link
          href="/"
          className="brand"
          aria-label="The Healing Experience home"
          onClick={closeMenus}
        >
          <span className="brand-seal">
            <span aria-hidden="true">✳</span>
          </span>

          <span className="brand-script">
            The Healing Experience
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => {
            if (!item.children) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={isActive(item.href) ? "active" : ""}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.href}
                className={`nav-dropdown ${
                  desktopDropdown ? "open" : ""
                }`}
                onMouseEnter={() => setDesktopDropdown(true)}
                onMouseLeave={() => setDesktopDropdown(false)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setDesktopDropdown(false);
                  }
                }}
              >
                <Link
                  href={item.href}
                  className={isActive(item.href) ? "active" : ""}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>

                <button
                  type="button"
                  className="dd-toggle"
                  aria-label="Toggle services menu"
                  aria-expanded={desktopDropdown}
                  onClick={() =>
                    setDesktopDropdown((previous) => !previous)
                  }
                >
                  <ChevronDown size={16} aria-hidden="true" />
                </button>

                <div className="dropdown-menu">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={isActive(child.href) ? "active" : ""}
                      aria-current={
                        isActive(child.href) ? "page" : undefined
                      }
                      onClick={closeMenus}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Search */}
        <button
          type="button"
          className="search-button"
          aria-label="Search website"
        >
          <Search size={19} />
        </button>

        {/* Mobile Navigation */}
        <details className="mobile-menu">
          <summary aria-label="Open navigation menu">
            <Menu size={23} />
          </summary>

          <nav className="mobile-links" aria-label="Mobile navigation">
            {navigation.map((item) => {
              if (!item.children) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={isActive(item.href) ? "active" : ""}
                    aria-current={
                      isActive(item.href) ? "page" : undefined
                    }
                    onClick={closeMenus}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.href} className="mobile-group">
                  <button
                    type="button"
                    className="mobile-parent"
                    aria-expanded={mobileDropdown}
                    onClick={() =>
                      setMobileDropdown((previous) => !previous)
                    }
                  >
                    {item.label}

                    <ChevronDown
                      size={16}
                      className={mobileDropdown ? "rotate-180" : ""}
                    />
                  </button>

                  {mobileDropdown && (
                    <div className="mobile-subs">
                      <Link
                        href={item.href}
                        className="mobile-sub"
                        onClick={closeMenus}
                      >
                        All services
                      </Link>

                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="mobile-sub"
                          onClick={closeMenus}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </details>
      </div>
    </header>
  );
}
