import { useState } from "react";

export default function EmailLink({
  email,
  subject = "Inquiry — Sunshine",
  className = "",
  children,
}) {
  const [copied, setCopied] = useState(false);

  const handleClick = (e) => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }

    const isMobile =
      typeof navigator !== "undefined" &&
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (!isMobile && typeof window !== "undefined") {
      e.preventDefault();
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        email
      )}&su=${encodeURIComponent(subject)}`;
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <span className="inline-flex items-center gap-2 flex-wrap">
      <a
        href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}
        onClick={handleClick}
        className={className}
      >
        {children || email}
      </a>
      {copied && (
        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#C8A25D]/20 text-[#C8A25D]">
          Copied
        </span>
      )}
    </span>
  );
}
