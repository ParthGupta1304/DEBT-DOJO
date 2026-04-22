import { SignUp } from "@clerk/nextjs";
import styles from "../../../signin/page.module.css";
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
        <SignUp />
      </div>
    </div>
  );
}
