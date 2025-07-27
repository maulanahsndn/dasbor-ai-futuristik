import React from "react";
import { Printer, Share2, FileDown } from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

interface ExportActionsProps {
  targetId: string; // ID elemen yang mau di export
}

const ExportActions: React.FC<ExportActionsProps> = ({ targetId }) => {
  const handleExportPDF = async () => {
    const element = document.getElementById(targetId);
    if (!element) return;

    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("dashboard-export.pdf");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShareWhatsApp = () => {
    const url = window.location.href; // Bisa ganti dengan file PDF hasil export
    const message = encodeURIComponent(`Lihat hasil dashboard saya: ${url}`);
    window.open(`https://wa.me/?text=${message}`, "_blank");
  };

  return (
    <div className="flex gap-3 mt-4">
      <button
        onClick={handleExportPDF}
        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 rounded-lg flex items-center gap-2 text-white shadow"
      >
        <FileDown className="w-4 h-4" /> PDF
      </button>
      <button
        onClick={handleShareWhatsApp}
        className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg flex items-center gap-2 text-white shadow"
      >
        <Share2 className="w-4 h-4" /> WhatsApp
      </button>
      <button
        onClick={handlePrint}
        className="px-4 py-2 bg-orange-600 hover:bg-orange-700 rounded-lg flex items-center gap-2 text-white shadow"
      >
        <Printer className="w-4 h-4" /> Print
      </button>
    </div>
  );
};

export default ExportActions;
