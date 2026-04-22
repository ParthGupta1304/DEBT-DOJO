import Link from "next/link";
import styles from "./page.module.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In - DebtDojo",
  description: "Sign in to your DebtDojo account. Identify. Attack. Eliminate.",
};

export default function SignInPage() {
  return (
    <div className={styles.authPage}>
      <div className={styles.authKanji}>入</div>
      <div className={styles.authContainer}>
        <div className={`card ${styles.authCard}`}>
          <div className={styles.authHeader}>
            <div className={styles.authBrand}>DEBTDOJO</div>
            <p className={styles.authTagline}>Identify. Attack. Eliminate.</p>
          </div>

          <form className={styles.authForm} action={async () => {
            "use server";
            const { redirect } = await import("next/navigation");
            redirect("/dashboard");
          }}>
            <div className={styles.formGroup}>
              <label className="input-label">EMAIL ADDRESS</label>
              <input
                type="email"
                className="input-field"
                placeholder="ronin@debtdojo.com"
                id="signin-email"
                name="email"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className="input-label">PASSWORD</label>
              <input
                type="password"
                className="input-field"
                placeholder="Enter your passphrase"
                id="signin-password"
                name="password"
                required
              />
            </div>

            <button type="submit" className={`btn btn-primary ${styles.authSubmit}`} id="signin-submit">
              ENTER THE DOJO
            </button>

            <div className={styles.authMeta}>
              <Link href="#" className={styles.forgotLink}>
                Forgot Password?
              </Link>
            </div>
          </form>

          <div className={styles.authFooter}>
            <span className="text-muted">New Recruit?</span>{" "}
            <Link href="/signup">Sign Up</Link>
          </div>
        </div>

        <div className={styles.authCopyright}>
          © 2024 DEBTDOJO. CONQUER YOUR DEBT WITH LETHAL PRECISION.
        </div>
      </div>
    </div>
  );
}
