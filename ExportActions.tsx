import React from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Share2, Download, Printer } from "lucide-react";

interface Props {
  targetId: string;
}

const ExportActions: React.FC<Props> = ({ targetId }) => {
  const captureElement = async () => {
    const input = document.getElementById(targetId);
    if (!input) return null;
    const canvas = await html2canvas(input, { scale: 2 });
    return canvas.toDataURL("image/png");
  };

  const exportPDF = async () => {
    const imgData = await captureElement();
    if (!imgData) return;
    const pdf = new jsPDF("p", "mm", "a4");
    const width = pdf.internal.pageSize.getWidth();
    const height = pdf.internal.pageSize.getHeight();
    pdf.addImage(imgData, "PNG", 0, 0, width, height);
    pdf.save("dashboard.pdf");
  };

  const shareImage = async () => {
    const imgData = await captureElement();
    if (!imgData) return;

    if (navigator.share) {
      const blob = await (await fetch(imgData)).blob();
      const file = new File([blob], "dashboard.png", { type: "image/png" });
      try {
        await navigator.share({
          files: [file],
          title: "Dashboard",
          text: "Bagikan dashboard ke WhatsApp atau media lain",
        });
      } catch (err) {
        console.error("Share gagal:", err);
      }
    } else {
      window.open(`https://wa.me/?text=Dashboard%20terbaru`, "_blank");
    }
  };

  const printPage = async () => {
    const imgData = await captureElement();
    if (!imgData) return;
    const win = window.open();
    if (!win) return;
    win.document.write(`<img src="${imgData}" style="width:100%">`);
    win.document.close();
    win.print();
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
      <button
        onClick={exportPDF}
        className="p-4 rounded-full bg-gradient-to-r from-orange-500 to-purple-600 shadow-lg hover:scale-110 transition-transform"
        title="Export PDF"
      >
        <Download className="w-6 h-6 text-white" />
      </button>

      <button
        onClick={shareImage}
        className="p-4 rounded-full bg-gradient-to-r from-green-500 to-teal-600 shadow-lg hover:scale-110 transition-transform"
        title="Share"
      >
        <Share2 className="w-6 h-6 text-white" />
      </button>

      <button
        onClick={printPage}
        className="p-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-600 shadow-lg hover:scale-110 transition-transform"
        title="Print"
      >
        <Printer className="w-6 h-6 text-white" />
      </button>
    </div>
  );
};

export default ExportActions;
