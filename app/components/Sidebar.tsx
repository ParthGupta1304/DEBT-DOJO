"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Sidebar.module.css";

const navItems = [
  { icon: "dashboard", label: "Dojo Floor", href: "/dashboard" },
  { icon: "forum", label: "Sensei Chat", href: "/chat" },
  { icon: "gavel", label: "The Verdict", href: "/verdict" },
  { icon: "local_fire_department", label: "The Roast", href: "/roast" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <Link href="/" className={styles.logoLink}>
          <div className={styles.logoBrand}>DEBTDOJO</div>
          <div className={styles.logoTagline}>FINANCIAL DISCIPLINE</div>
        </Link>
      </div>

      <nav className={styles.nav}>
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.navItem} ${
              pathname === item.href ? styles.navItemActive : ""
            }`}
          >
            <span className="material-icons">{item.icon}</span>
            <span className={styles.navLabel}>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className={styles.footer}>
        <Link href="/goals" className={styles.footerLink}>
          Missions
        </Link>
        <Link href="#" className={styles.footerLink}>
          Philosophy
        </Link>
        <Link href="#" className={styles.footerLink}>
          Scrolls
        </Link>
      </div>
    </aside>
  );
}
