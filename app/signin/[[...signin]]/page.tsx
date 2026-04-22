import { SignIn } from "@clerk/nextjs";
import styles from "../../page.module.css";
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
        <SignIn />
      </div>
    </div>
  );
}
