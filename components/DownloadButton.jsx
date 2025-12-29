"use client";

export default function DownloadButton() {
  const handleClick = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <button type="button" className="download-button" onClick={handleClick}>
      Download PDF
    </button>
  );
}
