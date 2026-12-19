import { useState } from "react";
import { Calendar, Clock, Users, MessageCircle, Info } from "lucide-react";
import { buildBookingWhatsAppUrl, RESTAURANT_INFO } from "../data/restaurantInfo";

export default function BookingForm() {
  const todayStr = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: todayStr,
    time: "19:30",
    guests: "4",
    requests: "",
  });

  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappUrl = buildBookingWhatsAppUrl(formData);
    setSubmittedNotice(true);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      id="book-table"
      className="bg-[#FFF8EF] border border-[#EDE3D5] rounded-2xl p-6 sm:p-8 shadow-md"
    >
      <div className="mb-6">
        <span className="inline-block text-xs uppercase tracking-[0.2em] font-semibold text-[#D87532] mb-2">
          Table Reservation Enquiry
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#191719]">
          Book Your Table via WhatsApp
        </h3>
        <p className="text-sm text-[#191719]/75 mt-2 leading-relaxed">
          Share your preferred date, time, and party size below. Submitting opens WhatsApp
          with your enquiry prefilled for our team at {RESTAURANT_INFO.phoneDisplay}.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="booking-name"
              className="block text-xs font-semibold uppercase tracking-wider text-[#191719]/80 mb-1.5"
            >
              Customer Name *
            </label>
            <input
              id="booking-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full rounded-xl border border-[#EDE3D5] bg-white px-4 py-3 text-sm text-[#191719] placeholder:text-[#191719]/40 focus:border-[#591D25] focus:outline-none focus:ring-2 focus:ring-[#591D25]/15"
            />
          </div>

          <div>
            <label
              htmlFor="booking-phone"
              className="block text-xs font-semibold uppercase tracking-wider text-[#191719]/80 mb-1.5"
            >
              Phone Number *
            </label>
            <input
              id="booking-phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 XXXXX XXXXX"
              className="w-full rounded-xl border border-[#EDE3D5] bg-white px-4 py-3 text-sm text-[#191719] placeholder:text-[#191719]/40 focus:border-[#591D25] focus:outline-none focus:ring-2 focus:ring-[#591D25]/15"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="booking-date"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#191719]/80 mb-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-[#591D25]" />
              Date *
            </label>
            <input
              id="booking-date"
              name="date"
              type="date"
              required
              min={todayStr}
              value={formData.date}
              onChange={handleChange}
              className="w-full rounded-xl border border-[#EDE3D5] bg-white px-3.5 py-3 text-sm text-[#191719] focus:border-[#591D25] focus:outline-none focus:ring-2 focus:ring-[#591D25]/15"
            />
          </div>

          <div>
            <label
              htmlFor="booking-time"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#191719]/80 mb-1.5"
            >
              <Clock className="w-3.5 h-3.5 text-[#591D25]" />
              Preferred Time *
            </label>
            <input
              id="booking-time"
              name="time"
              type="time"
              required
              min="06:00"
              max="23:00"
              value={formData.time}
              onChange={handleChange}
              className="w-full rounded-xl border border-[#EDE3D5] bg-white px-3.5 py-3 text-sm text-[#191719] focus:border-[#591D25] focus:outline-none focus:ring-2 focus:ring-[#591D25]/15"
            />
          </div>

          <div>
            <label
              htmlFor="booking-guests"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#191719]/80 mb-1.5"
            >
              <Users className="w-3.5 h-3.5 text-[#591D25]" />
              Number of Guests *
            </label>
            <select
              id="booking-guests"
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              className="w-full rounded-xl border border-[#EDE3D5] bg-white px-3.5 py-3 text-sm text-[#191719] focus:border-[#591D25] focus:outline-none focus:ring-2 focus:ring-[#591D25]/15"
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5">5 Guests</option>
              <option value="6">6 Guests</option>
              <option value="8">8 Guests</option>
              <option value="10+">10+ Guests (Group / Family)</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="booking-requests"
            className="block text-xs font-semibold uppercase tracking-wider text-[#191719]/80 mb-1.5"
          >
            Special Requests (Optional)
          </label>
          <textarea
            id="booking-requests"
            name="requests"
            rows={3}
            value={formData.requests}
            onChange={handleChange}
            placeholder="Indoor AC seating, outdoor seating, family table, or any dietary notes..."
            className="w-full rounded-xl border border-[#EDE3D5] bg-white px-4 py-3 text-sm text-[#191719] placeholder:text-[#191719]/40 focus:border-[#591D25] focus:outline-none focus:ring-2 focus:ring-[#591D25]/15"
          />
        </div>

        <div className="rounded-xl bg-[#EDE3D5]/70 border border-[#D6A84B]/30 p-3.5 flex items-start gap-3">
          <Info className="w-4 h-4 text-[#591D25] shrink-0 mt-0.5" />
          <p className="text-xs text-[#191719]/80 leading-relaxed">
            <strong>Please note:</strong> Submitting this form sends a reservation{" "}
            <em>enquiry</em> on WhatsApp. Your table reservation is only finalized once
            confirmed directly by Kakarla&apos;s Kitchen.
          </p>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2.5 bg-[#591D25] hover:bg-[#43141A] text-[#FFF8EF] font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
        >
          <MessageCircle className="w-5 h-5 text-[#D6A84B]" />
          <span>Send Reservation Enquiry on WhatsApp</span>
        </button>

        {submittedNotice && (
          <div
            role="status"
            className="rounded-xl bg-[#D6A84B]/15 border border-[#D6A84B]/50 p-3.5 text-xs text-[#191719] leading-relaxed"
          >
            WhatsApp has been opened with your reservation details. Please send the
            message in WhatsApp—our team will reply to confirm availability. You can
            also call us directly at{" "}
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="font-semibold underline text-[#591D25]"
            >
              {RESTAURANT_INFO.phoneDisplay}
            </a>
            .
          </div>
        )}
      </form>
    </div>
  );
}
