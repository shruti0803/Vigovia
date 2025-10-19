import React, { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import PdfItinerary from "./components/pdfItinerary";

export default function App() {
  const [form, setForm] = useState({
    tripTitle: "7-Day Bali Itinerary",
    travelerName: "John Doe",
    startDate: "",
    endDate: "",
    contact: "",
    overview: "",
    days: [
      {
        day: "Day 1",
        title: "Arrival & Uluwatu",
        details: "Arrive at Denpasar. Transfer to hotel. Sunset at Uluwatu.",
      },
      {
        day: "Day 2",
        title: "Ubud Exploration",
        details: "Visit rice terraces and monkey forest.",
      },
    ],
    companyName: "Vigovia Travels",
    companyAddress: "123 Travel Lane, City, Country",
    companyPhone: "+91 98765 43210",
    companyEmail: "hello@vigovia.com",
    flights: [
      {
        date: "Thu 10 Jan’24",
        detail: "Fly Air India (AX-123) from Delhi (DEL) to Singapore (SIN).",
      },
    ],
    hotels: [
      {
        city: "Singapore",
        checkIn: "24/02/2024",
        checkOut: "26/02/2024",
        nights: 2,
        hotelName: "Super Townhouse Oak Vashi formerly Blue Diamond",
      },
    ],
    importantNotes: [
      {
        point: "Flight/Hotel Cancellation",
        detail: "All cancellations follow airline/hotel policies.",
      },
      {
        point: "Trip Insurance",
        detail: "Recommended for all international travelers.",
      },
      {
        point: "Hotel Check-In & Check Out",
        detail: "Standard check-in after 2 PM, checkout before 11 AM.",
      },
    ],
     paymentPlan: {
    totalAmount: "₹9,00,000 for 3 pax (inclusive of GST)",
    tcs: "not collected",
    installments: [
      { title: "Installment 1", amount: "₹3,50,000" },
      { title: "Installment 2", amount: "₹4,00,000" },
      { title: "Remaining", amount: "—" },
    ],
    dueDates: [
      "Initial Payment",
      "Post Visa Approval",
      "20 Days Before Departure",
    ],
  },
  });

  const previewRef = useRef(null);

  const updateField = (path, value) => {
    setForm((prev) => {
      const copy = JSON.parse(JSON.stringify(prev));
      const keys = path.split(".");
      let cur = copy;
      for (let i = 0; i < keys.length - 1; i++) cur = cur[keys[i]];
      cur[keys[keys.length - 1]] = value;
      return copy;
    });
  };

  const addDay = () =>
    setForm((prev) => ({
      ...prev,
      days: [
        ...prev.days,
        { day: `Day ${prev.days.length + 1}`, title: "New Activity", details: "" },
      ],
    }));

  const removeDay = (idx) =>
    setForm((prev) => ({
      ...prev,
      days: prev.days.filter((_, i) => i !== idx),
    }));

async function generatePdf() {
  const el = previewRef.current;
  if (!el) return;

  // clone the node so you can safely mutate styles
  const clone = el.cloneNode(true);
  clone.style.position = "fixed";
  clone.style.left = "-9999px";
  clone.style.top = "0";
  clone.style.zIndex = "-1";
  document.body.appendChild(clone);

  // walk every element and normalise bad CSS colours
  clone.querySelectorAll("*").forEach((child) => {
    const cs = getComputedStyle(child);

    // background
    const bg = cs.backgroundColor;
    if (bg && bg.includes("oklch")) {
      child.style.backgroundColor = "rgb(255,255,255)";
    }

    // text colour
    const color = cs.color;
    if (color && color.includes("oklch")) {
      child.style.color = "rgb(0,0,0)";
    }

    // border
    const border = cs.borderColor;
    if (border && border.includes("oklch")) {
      child.style.borderColor = "rgb(229,231,235)";
    }
  });

  // a few Tailwind elements use gradient backgrounds – neutralise them
  clone.querySelectorAll("[class*='bg-gradient']").forEach((el) => {
    el.style.backgroundImage = "none";
    el.style.backgroundColor = "#fff";
  });

  // capture
  try {
    const canvas = await html2canvas(clone, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      logging: false,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({ unit: "px", format: [canvas.width, canvas.height] });
    pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
    pdf.save((form.tripTitle || "itinerary") + ".pdf");
  } catch (err) {
    console.error("html2canvas failed:", err);
  } finally {
    clone.remove();
  }
}



  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
        {/* -------- FORM SECTION -------- */}
        <div className="w-full lg:w-1/3 bg-white p-5 sm:p-6 rounded-2xl shadow overflow-y-auto max-h-[85vh]">
          <h2 className="text-2xl font-semibold mb-4">Itinerary Form</h2>

          {/* General Info */}
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium">Trip Title</label>
              <input
                value={form.tripTitle}
                onChange={(e) => updateField("tripTitle", e.target.value)}
                className="w-full border rounded p-2 mt-1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Traveler Name</label>
              <input
                value={form.travelerName}
                onChange={(e) => updateField("travelerName", e.target.value)}
                className="w-full border rounded p-2 mt-1"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1">
                <label className="block text-sm font-medium">Start Date</label>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => updateField("startDate", e.target.value)}
                  className="w-full border rounded p-2 mt-1"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium">End Date</label>
                <input
                  type="date"
                  value={form.endDate}
                  onChange={(e) => updateField("endDate", e.target.value)}
                  className="w-full border rounded p-2 mt-1"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium">Contact</label>
              <input
                value={form.contact}
                onChange={(e) => updateField("contact", e.target.value)}
                className="w-full border rounded p-2 mt-1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Trip Overview</label>
              <textarea
                value={form.overview}
                onChange={(e) => updateField("overview", e.target.value)}
                className="w-full border rounded p-2 mt-1 h-24"
              />
            </div>
          </div>

          {/* ------- Flights ------- */}
          <div className="mt-6">
            <h3 className="text-lg font-medium">Flight Bookings</h3>
            <div className="space-y-2 max-h-48 overflow-auto">
              {form.flights.map((f, idx) => (
                <div key={idx} className="border p-2 rounded grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    placeholder="Date"
                    value={f.date}
                    onChange={(e) => updateField(`flights.${idx}.date`, e.target.value)}
                    className="border rounded p-1 col-span-1"
                  />
                  <input
                    placeholder="Details"
                    value={f.detail}
                    onChange={(e) => updateField(`flights.${idx}.detail`, e.target.value)}
                    className="border rounded p-1 col-span-2"
                  />
                  <button
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        flights: prev.flights.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-sm text-red-600 text-right col-span-full"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  flights: [...prev.flights, { date: "", detail: "" }],
                }))
              }
              className="mt-2 px-3 py-2 bg-indigo-600 text-white rounded"
            >
              Add Flight
            </button>
          </div>

          {/* ------- Hotels ------- */}
          <div className="mt-6">
            <h3 className="text-lg font-medium">Hotel Bookings</h3>
            <div className="space-y-2 max-h-56 overflow-auto">
              {form.hotels.map((h, idx) => (
                <div key={idx} className="border p-2 rounded grid grid-cols-2 sm:grid-cols-5 gap-2">
                  <input
                    className="border p-1 rounded"
                    placeholder="City"
                    value={h.city}
                    onChange={(e) => updateField(`hotels.${idx}.city`, e.target.value)}
                  />
                  <input
                    className="border p-1 rounded"
                    placeholder="Check-In"
                    value={h.checkIn}
                    onChange={(e) => updateField(`hotels.${idx}.checkIn`, e.target.value)}
                  />
                  <input
                    className="border p-1 rounded"
                    placeholder="Check-Out"
                    value={h.checkOut}
                    onChange={(e) => updateField(`hotels.${idx}.checkOut`, e.target.value)}
                  />
                  <input
                    className="border p-1 rounded"
                    placeholder="Nights"
                    value={h.nights}
                    onChange={(e) => updateField(`hotels.${idx}.nights`, e.target.value)}
                  />
                  <input
                    className="border p-1 rounded col-span-2 sm:col-span-1"
                    placeholder="Hotel Name"
                    value={h.hotelName}
                    onChange={(e) => updateField(`hotels.${idx}.hotelName`, e.target.value)}
                  />
                  <button
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        hotels: prev.hotels.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-sm text-red-600 col-span-full text-right"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  hotels: [
                    ...prev.hotels,
                    { city: "", checkIn: "", checkOut: "", nights: "", hotelName: "" },
                  ],
                }))
              }
              className="mt-2 px-3 py-2 bg-indigo-600 text-white rounded"
            >
              Add Hotel
            </button>
          </div>

          {/* ------- Important Notes ------- */}
          <div className="mt-6">
            <h3 className="text-lg font-medium">Important Notes</h3>
            <div className="space-y-2 max-h-56 overflow-auto">
              {form.importantNotes.map((n, idx) => (
                <div key={idx} className="border p-2 rounded grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    className="border p-1 rounded"
                    placeholder="Point"
                    value={n.point}
                    onChange={(e) =>
                      updateField(`importantNotes.${idx}.point`, e.target.value)
                    }
                  />
                  <input
                    className="border p-1 rounded"
                    placeholder="Detail"
                    value={n.detail}
                    onChange={(e) =>
                      updateField(`importantNotes.${idx}.detail`, e.target.value)
                    }
                  />
                  <button
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        importantNotes: prev.importantNotes.filter((_, i) => i !== idx),
                      }))
                    }
                    className="col-span-full text-right text-sm text-red-600"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  importantNotes: [...prev.importantNotes, { point: "", detail: "" }],
                }))
              }
              className="mt-2 px-3 py-2 bg-indigo-600 text-white rounded"
            >
              Add Note
            </button>
          </div>

          {/* ------- Daily Plan ------- */}
          <div className="mt-6">
            <h3 className="text-lg font-medium">Daily Plan</h3>
            <div className="space-y-2 max-h-56 overflow-auto">
              {form.days.map((d, idx) => (
                <div key={idx} className="border p-2 rounded flex flex-col sm:flex-row gap-2">
                  <input
                    className="border p-1 rounded w-full sm:w-24"
                    value={d.day}
                    onChange={(e) => updateField(`days.${idx}.day`, e.target.value)}
                  />
                  <div className="flex-1 space-y-1">
                    <input
                      className="border p-1 rounded w-full"
                      placeholder="Title"
                      value={d.title}
                      onChange={(e) => updateField(`days.${idx}.title`, e.target.value)}
                    />
                    <input
                      className="border p-1 rounded w-full"
                      placeholder="Details"
                      value={d.details}
                      onChange={(e) => updateField(`days.${idx}.details`, e.target.value)}
                    />
                  </div>
                  <button
                    onClick={() => removeDay(idx)}
                    className="text-sm text-red-600 self-end sm:self-center"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                onClick={addDay}
                className="px-4 py-2 bg-indigo-600 text-white rounded"
              >
                Add Day
              </button>
              <button
                onClick={generatePdf}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Get Itinerary (PDF)
              </button>
            </div>
          </div>
        </div>

        {/* -------- PREVIEW SECTION -------- */}
        <div className="w-full lg:w-2/3">
          <div className="bg-white p-5 sm:p-6 rounded-2xl shadow">
            <h2 className="text-xl font-semibold mb-4">PDF Preview</h2>
            <PdfItinerary form={form} previewRef={previewRef} />
            <p className="mt-3 text-sm text-gray-500">
              Note: The PDF matches this preview. Replace fonts/colors with your Figma assets
              for pixel-perfect export.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
