import type { ReactNode } from "react";
import { useEffect } from "react";
import styles from "./ContentWrapper.module.css";

type ContentWrapperProps = {
  children: ReactNode;
  pagetitle?: string;
  description?: string;
};

export const ContentWrapper = ({
  children,
  pagetitle,
  description,
}: ContentWrapperProps) => {
  // Update the browser title and page description whenever the page changes.
  useEffect(() => {
    if (pagetitle) {
      document.title = pagetitle;
    }

    if (description) {
      const metaDescription = document.querySelector(
        'meta[name="description"]',
      );

      if (metaDescription) {
        metaDescription.setAttribute("content", description);
      }
    }
  }, [pagetitle, description]);

  return <section className={styles.content}>{children}</section>;
};