import Navbar from "./components/Navbar";
import styles from "./page.module.css";
import Link from "next/link";

export default function LandingPage() {
  console.log("[LandingPage] Rendering landing page");
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroKanji}>武</div>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Financial Discipline.
              <br />
              <span className={styles.heroTitleAccent}>No Excuses.</span>
            </h1>
            <p className={styles.heroSubtitle}>
              AI debt coaching with lethal precision. We analyze your
              liabilities, identify the weakest links, and execute a strike plan
              to eliminate your debt. Are you ready to conquer?
            </p>
            <div className={styles.heroActions}>
              <Link href="/signup" className="btn btn-primary">
                ENLIST NOW
                <span className="material-icons" style={{ fontSize: 18 }}>
                  arrow_forward_ios
                </span>
              </Link>
              <Link href="#methodology" className="btn btn-secondary">
                VIEW METHODOLOGY
              </Link>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroCard}>
              <div className={styles.heroCardHeader}>
                <span className="label-caps text-primary">TARGET LOCK</span>
                <span className="kanji-tag kanji-tag-danger">
                  <span style={{ fontFamily: "var(--font-kanji)" }}>斬</span>
                  ACTIVE
                </span>
              </div>
              <div className={styles.heroCardMetric}>
                <span className={styles.metricValue}>$24,850</span>
                <span className={styles.metricLabel}>Total Debt Remaining</span>
              </div>
              <div className="debt-striker">
                <div
                  className="debt-striker-fill"
                  style={{ width: "62%" }}
                ></div>
              </div>
              <div className={styles.heroCardFooter}>
                <span className="label-caps text-muted">62% ELIMINATED</span>
                <span className="label-caps" style={{ color: "var(--color-success)" }}>
                  ↓ $4,200 THIS MONTH
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className={styles.features} id="strike-plan">
          <div className={styles.sectionHeader}>
            <span className="label-caps text-primary">THE METHODOLOGY</span>
            <h2>Three Strikes. Zero Mercy.</h2>
            <p className="text-muted body-lg">
              Our AI sensei deploys a battle-tested framework to systematically
              dismantle your debt.
            </p>
          </div>
          <div className={styles.featureGrid}>
            <div className={`card card-accent asanoha-bg ${styles.featureCard}`}>
              <div className={styles.featureIcon}>
                <span className="material-icons">search</span>
              </div>
              <div className={styles.featureNumber}>01</div>
              <h3>Identify</h3>
              <p className="text-muted">
                Deep forensic analysis of every liability. Interest rates,
                minimum payments, penalty structures — nothing hides from the
                Sensei.
              </p>
            </div>
            <div className={`card card-accent asanoha-bg ${styles.featureCard}`}>
              <div className={styles.featureIcon}>
                <span className="material-icons">gps_fixed</span>
              </div>
              <div className={styles.featureNumber}>02</div>
              <h3>Attack</h3>
              <p className="text-muted">
                AI-generated strike plans prioritize high-interest targets. The
                avalanche method meets machine precision.
              </p>
            </div>
            <div className={`card card-accent asanoha-bg ${styles.featureCard}`}>
              <div className={styles.featureIcon}>
                <span className="material-icons">delete_sweep</span>
              </div>
              <div className={styles.featureNumber}>03</div>
              <h3>Eliminate</h3>
              <p className="text-muted">
                Automated tracking, brutal accountability, and no-excuse
                coaching until every balance reads zero.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className={styles.stats} id="dojo">
          <div className={styles.statGrid}>
            <div className={styles.statItem}>
              <div className={styles.statValue}>$2.4M+</div>
              <div className={styles.statLabel}>Debt Eliminated</div>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.statItem}>
              <div className={styles.statValue}>1,247</div>
              <div className={styles.statLabel}>Active Ronin</div>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.statItem}>
              <div className={styles.statValue}>94%</div>
              <div className={styles.statLabel}>Strike Success Rate</div>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.statItem}>
              <div className={styles.statValue}>14mo</div>
              <div className={styles.statLabel}>Avg. Time to Freedom</div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.cta} id="mission">
          <div className={styles.ctaKanji}>道</div>
          <h2>Your Debt Ends Here.</h2>
          <p className="text-muted body-lg">
            Stop negotiating with mediocrity. The Dojo awaits.
          </p>
          <Link href="/signup" className="btn btn-primary">
            BEGIN YOUR MISSION
            <span className="material-icons" style={{ fontSize: 18 }}>
              arrow_forward_ios
            </span>
          </Link>
        </section>

        {/* Footer */}
        <footer className={styles.footer}>
          <div className="blade-divider"></div>
          <div className={styles.footerInner}>
            <div className={styles.footerBrand}>
              <span className={styles.footerLogo}>DEBTDOJO</span>
              <span className="text-muted" style={{ fontSize: 12 }}>
                © 2024 DEBTDOJO. CONQUER YOUR DEBT WITH LETHAL PRECISION.
              </span>
            </div>
            <div className={styles.footerLinks}>
              <Link href="#">TERMINOLOGY</Link>
              <Link href="#">PRIVACY PROTOCOL</Link>
              <Link href="#">CODE OF CONDUCT</Link>
              <Link href="#">SUPPORT</Link>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
