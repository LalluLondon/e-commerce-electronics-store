import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import styles from "./SectionHeader.module.css";

const SectionHeader = ({ title, link, icon: Icon }) => {
  return (
    <div className={styles.header}>
      <h2 className={styles.title}>
        {Icon && <Icon size={24} className={styles.icon} />}
        {title}
      </h2>
      {link && (
        <Link href={link} className={styles.viewAll}>
          View All <ChevronRight size={16} />
        </Link>
      )}
    </div>
  );
};

export default SectionHeader;
