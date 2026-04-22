import Link from "next/link";
import styles from "../signin/page.module.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enlist - DebtDojo",
  description: "Enlist as a Ronin. Join DebtDojo and conquer your debt with brutal AI coaching.",
};

export default function SignUpPage() {
  return (
    <div className={styles.authPage}>
      <div className={styles.authKanji}>兵</div>
      <div className={styles.authContainer}>
        <div className={`card ${styles.authCard}`}>
          <div className={styles.authHeader}>
            <div className={styles.authBrand}>DEBTDOJO</div>
            <h1 style={{ fontSize: 24, marginTop: 16, letterSpacing: "-0.02em" }}>
              ENLIST AS A RONIN
            </h1>
          </div>

          <form className={styles.authForm} action={async () => {
            "use server";
            const { redirect } = await import("next/navigation");
            redirect("/dashboard");
          }}>
            <div className={styles.formGroup}>
              <label className="input-label">CALL SIGN</label>
              <input
                type="text"
                className="input-field"
                placeholder="Your warrior name"
                id="signup-name"
                name="name"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className="input-label">EMAIL ADDRESS</label>
              <input
                type="email"
                className="input-field"
                placeholder="ronin@debtdojo.com"
                id="signup-email"
                name="email"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className="input-label">PASSPHRASE</label>
              <input
                type="password"
                className="input-field"
                placeholder="Minimum 8 characters"
                id="signup-password"
                name="password"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className="input-label">CONFIRM PASSPHRASE</label>
              <input
                type="password"
                className="input-field"
                placeholder="Confirm your passphrase"
                id="signup-password-confirm"
                name="passwordConfirm"
                required
              />
            </div>

            <button type="submit" className={`btn btn-primary ${styles.authSubmit}`} id="signup-submit">
              BEGIN TRAINING
            </button>
          </form>

          <div className={styles.authFooter}>
            <span className="text-muted">Already a Ronin?</span>{" "}
            <Link href="/signin">Sign In</Link>
          </div>
        </div>

        <div className={styles.authCopyright}>
          © 2024 DEBTDOJO. CONQUER YOUR DEBT WITH LETHAL PRECISION.
        </div>
      </div>
    </div>
  );
}
