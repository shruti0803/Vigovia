import React from "react";



export default function PdfItinerary({ form, previewRef }) {
  return (
      <div ref={previewRef} className="w-full bg-white px-4 sm:px-6 lg:px-10 py-8 space-y-12 font-roboto">
      {/* -------- PDF Header Section -------- */}
      <section className="relative w-full max-w-5xl mx-auto">
        {/* Company Name / Header */}
        <div className="flex flex-col items-center justify-center relative">
          <p className="text-[#936FE0] font-red-rose text-5xl sm:text-6xl md:text-7xl leading-tight">
            vigovia
          </p>
          <p className="mt-2 text-[#321E5D] font-red-hat font-medium text-lg sm:text-xl">
            PLAN.PACK.GO
          </p>

          {/* Decorative vector line */}
          <svg className="mt-2 w-12 h-4 rotate-[4deg]" viewBox="0 0 49 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M48.1145 2.59518C47.9819 2.31147 47.805 2.12842 47.6134 1.93025C45.2862 -0.477607 42.6429 0.827804 42.6429 0.827804L25.3412 7.55172C25.1099 7.64529 24.7581 7.39523 24.5528 7.29252L14.2325 0.0469185C14.0272 -0.0557845 13.704 0.0157361 13.5144 0.205864L12.2504 1.47309C12.0607 1.66321 12.0085 1.98933 12.1343 2.19786L16.8669 10.2587C16.9927 10.4673 17.1118 10.7141 16.8805 10.8072L8.14146 14.2434C7.91006 14.3366 7.55969 14.3151 7.36288 14.1956C7.36288 14.1956 2.8328 11.4455 1.77652 10.7827C1.57788 10.6342 1.36689 10.69 1.18392 10.8263C0.77187 11.1332 0.182495 11.6994 0.182495 11.6994C-0.0104585 11.8848 -0.0578933 12.2003 0.0772065 12.4005L2.93819 16.9597C3.07325 17.1598 3.37986 17.3511 3.61075 17.3759L12.6089 17.4583C12.8398 17.4831 13.2191 17.4328 13.4518 17.3464C13.4518 17.3464 42.6991 6.07186 42.8974 5.89439C42.8974 5.89439 46.7276 4.47277 47.866 3.25543C48.0824 3.02407 48.2472 2.87888 48.1145 2.59518Z"
              fill="#321E5D"
            />
          </svg>
        </div>

        {/* Gradient Box */}
        <div
          className="mt-8 w-full rounded-2xl py-12 sm:py-16 px-6 sm:px-12 flex flex-col items-center text-center space-y-2"
          style={{ background: "linear-gradient(90deg, #4BA1EB 0%, #936FE0 100%)" }}
        >
          <p className="text-lg sm:text-xl text-white font-medium">
            Hi, {form.travelerName || "Traveler"}!
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            {form.tripTitle || "Singapore Itinerary"}
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white">
            {form.tripDuration || "4 Days 3 Nights"}
          </p>

          {/* Icons */}
          <div className="flex gap-4 mt-4 text-white text-xl">
            <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10">✈️</div>
            <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10">🏨</div>
            <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10">🚕</div>
            <div
              className="w-10 h-6 sm:w-12 sm:h-8 bg-cover bg-center rounded"
              style={{ backgroundImage: "url('visa-purple.png')" }}
            />
          </div>
        </div>
      </section>

      {/* Flight Info */}
      <section className="max-w-5xl mx-auto bg-white rounded-2xl border border-[#541C9C] p-6 space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold mb-2">Flight Info</h2>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 text-center">
          <p className="font-bold">{form.flights[0]?.from || "Mumbai"}</p>
          <p className="font-bold">{form.flights[0]?.departureDate || "31/10/2025"}</p>
          <p className="font-bold">{form.flights[0]?.arrivalDate || "01/11/2025"}</p>
          <p className="font-bold">{form.flights[0]?.to || "Singapore"}</p>
          <p className="font-bold">{form.travelerCount || 4}</p>
        </div>
      </section>
<section className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-10">
  <div className="relative flex flex-col md:flex-row gap-6">
    {/* Left timeline bar */}
    <div className="flex flex-col items-center space-y-8 md:w-16 w-12">
      <div className="bg-[#321E5D] w-full rounded-3xl flex-1"></div>
      {/* Time dots */}
      {form.day1?.map((slot, idx) => (
        <div key={idx} className="relative">
          <div className="w-5 h-5 rounded-full border-2 border-[#321E5D] bg-white"></div>
        </div>
      ))}
    </div>

    {/* Right content */}
    <div className="flex-1 flex flex-col space-y-8">
      {form.day1?.map((slot, idx) => (
        <div key={idx} className="flex flex-col md:flex-row md:items-start gap-4">
          {/* Time label */}
          <div className="font-bold text-black md:w-32 text-lg">{slot.time}</div>

          {/* Activity details */}
          <div className="bg-[#F9EEFF] border border-[#541C9C] rounded-2xl p-4 flex-1">
            <p className="font-medium text-base sm:text-lg">{slot.activity}</p>
            {slot.note && <p className="text-sm sm:text-base text-gray-700 mt-1">{slot.note}</p>}
          </div>

          {/* Optional date or image */}
          {slot.date && (
            <div className="hidden md:block font-bold text-black text-lg md:w-32">{slot.date}</div>
          )}
          {slot.image && (
            <img
              src={slot.image}
              alt="activity"
              className="w-full md:w-64 h-40 object-cover rounded-2xl"
            />
          )}
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Flight Summary */}
      <section className="border border-[#541C9C] rounded-2xl bg-white p-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-black mb-4">
          Flight Summary
        </h2>
        <ul className="space-y-3">
          {form.flights.map((f, idx) => (
            <li
              key={idx}
              className="border border-[#541C9C] rounded-lg bg-[#F9EEFF] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-3"
            >
              <span className="text-lg sm:text-xl font-medium text-black">
                {f.date}
              </span>
              <span className="text-lg sm:text-xl font-semibold text-black">
                {f.detail}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm sm:text-base text-black font-light">
          Note: All flights include meals, seat choice (excluding XL), and
          20kg/25Kg checked baggage.
        </p>
      </section>

      {/* Hotel Bookings */}
      <section className="border border-[#541C9C] rounded-2xl bg-white p-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-black mb-6">
          Hotel Bookings
        </h2>

        <div className="hidden sm:grid grid-cols-5 text-white text-lg font-medium mb-2">
          {["City", "Check In", "Check Out", "Nights", "Hotel Name"].map(
            (h, i) => (
              <div
                key={i}
                className="bg-[#321E5D] py-3 text-center first:rounded-tl-2xl last:rounded-tr-2xl"
              >
                {h}
              </div>
            )
          )}
        </div>

        <div className="space-y-2">
          {form.hotels.map((h, idx) => (
            <div
              key={idx}
              className="grid sm:grid-cols-5 text-base sm:text-lg bg-[#F9EEFF] text-black text-center py-3 rounded-lg border border-[#541C9C]"
            >
              <div>{h.city}</div>
              <div>{h.checkIn}</div>
              <div>{h.checkOut}</div>
              <div>{h.nights}</div>
              <div className="px-2">{h.hotelName}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-sm sm:text-base font-light text-black space-y-1">
          <p>1. All hotels are tentative and can be replaced with similar.</p>
          <p>2. Breakfast included for all hotel stays.</p>
          <p>3. All hotels will be 4★ and above category.</p>
          <p>4. Maximum occupancy — 2 people per room.</p>
        </div>
      </section>

      {/* Important Notes */}
      <section className="border border-[#541C9C] rounded-2xl bg-white p-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-black mb-6">
          Important Notes
        </h2>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Points */}
          <div className="bg-[#F9EEFF] rounded-2xl flex-1 overflow-hidden">
            <div className="bg-[#321E5D] text-white text-xl font-medium py-3 text-center">
              Point
            </div>
            <div className="p-6 space-y-3 text-base text-black">
              {form.importantNotes.map((n, idx) => (
                <div key={idx} className="capitalize">
                  {n.point || "—"}
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="bg-[#F9EEFF] rounded-2xl flex-1 overflow-hidden">
            <div className="bg-[#321E5D] text-white text-xl font-medium py-3 text-center">
              Details
            </div>
            <div className="p-6 space-y-3 text-base text-black text-center">
              {form.importantNotes.map((n, idx) => (
                <p key={idx} className="capitalize">
                  {n.detail || "—"}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Payment Plan */}
<section className="border border-[#541C9C] rounded-2xl bg-white p-6 space-y-6">
  <h2 className="text-2xl sm:text-3xl font-bold text-black mb-4">
    Payment Plan
  </h2>

  {/* Total Amount & TCS */}
  <div className="grid grid-cols-2 gap-4">
    <div className="bg-[#F9EEFF] border border-[#541C9C] rounded-lg p-4">
      <h3 className="font-medium text-lg mb-2">Total Amount</h3>
      <p className="font-bold text-xl">{form.paymentPlan.totalAmount}</p>
    </div>
    <div className="bg-[#F9EEFF] border border-[#541C9C] rounded-lg p-4">
      <h3 className="font-medium text-lg mb-2">TCS</h3>
      <p className="text-xl">{form.paymentPlan.tcs}</p>
    </div>
  </div>

  {/* Installments */}
  <div className="grid grid-cols-3 gap-4 mt-4">
    {form.paymentPlan.installments.map((inst, idx) => (
      <div key={idx} className="bg-[#F9EEFF] border border-[#541C9C] rounded-lg p-4">
        <h4 className="text-lg font-medium mb-2">{inst.title}</h4>
        <p className="text-xl">{inst.amount}</p>
        <p className="text-sm text-gray-700 mt-1">
          {form.paymentPlan.dueDates[idx]}
        </p>
      </div>
    ))}
  </div>
</section>

    </div>
  );
}
