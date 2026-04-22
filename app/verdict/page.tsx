"use client";

import { useState, useRef } from "react";
import styles from "./page.module.css";

export default function VerdictPage() {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragIn = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragOut = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      setFileName(files[0].name);
    }
  };

  return (
    <div className={styles.verdictPage}>
      <div className={styles.header}>
        <span className="label-caps text-primary">JUDGMENT CHAMBER</span>
        <h1 style={{ fontSize: 32, marginTop: 8 }}>The Verdict</h1>
        <p className="text-muted" style={{ marginTop: 8 }}>
          Submit your financial transgressions for judgment.
        </p>
      </div>

      {/* Upload Zone */}
      <div
        className={`${styles.uploadZone} ${isDragging ? styles.uploadZoneDragging : ""}`}
        onDragEnter={handleDragIn}
        onDragLeave={handleDragOut}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileRef.current?.click()}
        id="verdict-upload-zone"
      >
        <input
          type="file"
          ref={fileRef}
          className={styles.fileInput}
          onChange={(e) => {
            const files = e.target.files;
            if (files && files.length > 0) setFileName(files[0].name);
          }}
        />
        <span className="material-icons" style={{ fontSize: 48, color: "var(--color-on-surface-muted)" }}>
          upload_file
        </span>
        <h3 style={{ fontSize: 18, marginTop: 16 }}>
          Drag & drop scrolls here
        </h3>
        <p className="text-muted" style={{ fontSize: 14, marginTop: 4 }}>
          or click to browse local files
        </p>
        {fileName && (
          <div className={styles.uploadedFile}>
            <span className="material-icons" style={{ fontSize: 16 }}>description</span>
            {fileName}
          </div>
        )}
      </div>

      {/* Verdict Results */}
      <div className={styles.resultsSection}>
        <h2 style={{ fontSize: 24, marginBottom: 24 }}>CAPITAL DEPLOYMENT</h2>

        <div className={styles.verdictResult}>
          <div className={`card ${styles.verdictCard}`}>
            <div className={styles.verdictHeader}>
              <div className={styles.verdictStatus}>
                <span className="kanji-tag kanji-tag-danger" style={{ fontSize: 16, padding: "10px 20px" }}>
                  <span style={{ fontFamily: "var(--font-kanji)", fontSize: 20 }}>罰</span>
                  FAIL
                </span>
              </div>
            </div>
            <p className={styles.verdictText}>
              Unacceptable indiscipline detected in recent <strong>Dining</strong> transactions.
            </p>

            <div className={styles.verdictBreakdown}>
              <div className={styles.breakdownItem}>
                <span className="label-caps text-muted">CATEGORY</span>
                <span>Dining & Restaurants</span>
              </div>
              <div className={styles.breakdownItem}>
                <span className="label-caps text-muted">TOTAL SPEND</span>
                <span className="text-primary" style={{ fontFamily: "var(--font-headline)", fontWeight: 700 }}>$342.50</span>
              </div>
              <div className={styles.breakdownItem}>
                <span className="label-caps text-muted">BUDGET LIMIT</span>
                <span>$150.00</span>
              </div>
              <div className={styles.breakdownItem}>
                <span className="label-caps text-muted">OVERAGE</span>
                <span style={{ color: "var(--color-primary-light)", fontFamily: "var(--font-headline)", fontWeight: 700 }}>+$192.50</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
