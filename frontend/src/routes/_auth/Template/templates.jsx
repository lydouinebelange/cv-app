import { createFileRoute } from '@tanstack/react-router'
import { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import ClassicTemplate from "./TemplateClassic";
import ModernTemplate from "./TemplateModern";
import TemplateCreatif from "./TemplateCreatif";

function Templates() {
  const [primaryColor, setPrimaryColor] = useState("#1E40AF");
  const [accentColor, setAccentColor] = useState("#2563EB");

  // One ref per template
  const previewRefs = useRef({});

  const downloadPDF = async (name) => {
    const preview = previewRefs.current[name];
    if (!preview) return;

    const canvas = await html2canvas(preview);
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "px",
      format: "a4", // standard A4 page
    });

    // Scale image to fit the page
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const ratio = Math.min(pageWidth / canvas.width, pageHeight / canvas.height);

    pdf.addImage(
      imgData,
      "PNG",
      0,
      0,
      canvas.width * ratio,
      canvas.height * ratio
    );

    pdf.save(`${name}.pdf`);
  };

  const templates = [
    { name: "Classic", Component: ClassicTemplate },
    { name: "Modern", Component: ModernTemplate },
    { name: "Creative", Component: TemplateCreatif },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Color pickers */}
      <div className="flex gap-4 items-center mb-6">
        <div>
          <label className="block mb-1 font-semibold">Primary color</label>
          <input
            type="color"
            value={primaryColor}
            onChange={(e) => setPrimaryColor(e.target.value)}
            className="w-16 h-8 cursor-pointer"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Accent color</label>
          <input
            type="color"
            value={accentColor}
            onChange={(e) => setAccentColor(e.target.value)}
            className="w-16 h-8 cursor-pointer"
          />
        </div>
      </div>

      {/* Template cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {templates.map(({ name, Component }) => (
          <div
            key={name}
            className="border rounded-lg shadow-md overflow-hidden flex flex-col"
          >
            <div className="bg-gray-100 p-4 font-semibold text-center">
              {name}
            </div>
            <div className="flex-1 p-4 bg-white">
              <div
                ref={(el) => (previewRefs.current[name] = el)}
                className="overflow-auto"
              >
                <Component
                  primaryColor={primaryColor}
                  accentColor={accentColor}
                />
              </div>
            </div>
            <div className="p-4 text-center">
              <button
                onClick={() => downloadPDF(name)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Download PDF
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ✅ Correct TanStack Router export
export const templatesRoute = createFileRoute('/_auth/Template/templates')({
  component: Templates,
});
  