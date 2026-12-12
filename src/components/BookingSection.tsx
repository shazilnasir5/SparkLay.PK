import React, { useState } from 'react';
import { Phone, Instagram, MapPin, Clock, CheckCircle2, Send } from 'lucide-react';
import {
  SERVICES,
  PRICING_PACKAGES,
  SERVICE_AREAS,
  WHATSAPP_DISPLAY,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  buildWhatsAppUrl,
} from '../data/sparklayData';

export const BookingSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [carModel, setCarModel] = useState('');
  const [service, setService] = useState('Deep Detailing Package');
  const [date, setDate] = useState('');
  const [area, setArea] = useState(SERVICE_AREAS[0]);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const serviceOptions = [
    ...PRICING_PACKAGES.map((p) => `${p.name} Package`),
    ...SERVICES.map((s) => `${s.num}. ${s.title}`),
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    const cleanedPhone = phone.replace(/[\s-]/g, '');
    if (cleanedPhone.length < 10) {
      setErrorMsg('Please enter a valid mobile number (e.g. 03XX-XXXXXXX).');
      return;
    }

    if (!carModel.trim()) {
      setErrorMsg('Please enter your car make and model (e.g. Hyundai Sonata).');
      return;
    }

    const formattedMsg = [
      'Assalam-o-Alaikum SparkLay.PK! New At-Home Booking Request:',
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Vehicle: ${carModel.trim()}`,
      `• Service: ${service}`,
      `• Preferred Date: ${date || 'Earliest available slot'}`,
      `• Area: ${area}`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(formattedMsg);
    setSubmittedUrl(waUrl);

    // Trigger anchor navigation cleanly across desktop and mobile browsers
    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section id="contact" className="relative bg-white py-20 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#35AFE8] mb-3">
              · BOOK YOUR SLOT
            </p>
            <h2 className="font-display font-extrabold uppercase tracking-tight text-4xl sm:text-5xl xl:text-[54px] leading-[0.94] text-[#16205C]">
              WE COME TO{' '}
              <span className="text-[#45BBE9]">YOUR DRIVEWAY</span>
            </h2>

            <p className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#5C6B82]">
              SparkLay.PK operates exclusively as an at-home mobile detailing
              service across Islamabad &amp; Rawalpindi — no walk-in shop queues
              or leaving your keys behind.
            </p>

            <div className="mt-9 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#EDF6FD] text-[#16205C] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5C6B82]">
                    WhatsApp &amp; Phone
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      'Assalam-o-Alaikum SparkLay.PK! I would like to inquire about an appointment.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display font-bold text-2xl text-[#16205C] hover:text-[#35AFE8] transition-colors tabular-nums"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#EDF6FD] text-[#16205C] flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5C6B82]">
                    Instagram Reels &amp; Work
                  </div>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-bold text-[#16205C] hover:text-[#35AFE8] transition-colors"
                  >
                    {INSTAGRAM_HANDLE}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#EDF6FD] text-[#16205C] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5C6B82]">
                    Service Area
                  </div>
                  <div className="text-base font-bold text-[#16205C]">
                    Islamabad &amp; Rawalpindi
                  </div>
                  <p className="text-sm text-[#5C6B82] mt-0.5">
                    100% At-Home Mobile Service · No Walk-In Shop
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#EDF6FD] text-[#16205C] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5C6B82]">
                    Operating Hours
                  </div>
                  <div className="text-base font-bold text-[#16205C]">
                    Monday – Sunday · 9:00 AM to 9:00 PM
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Booking Form Card */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#F7FBFE] rounded-3xl p-6 sm:p-10 border border-[#DCEAF6] shadow-[0_24px_60px_rgba(22,32,92,0.06)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-6 mb-6 border-b border-[#E1ECF6]">
                <div>
                  <h3 className="font-display font-extrabold uppercase tracking-tight text-2xl sm:text-3xl text-[#16205C]">
                    INSTANT WHATSAPP BOOKING
                  </h3>
                  <p className="text-sm text-[#5C6B82] mt-1">
                    Fill in your vehicle details and send directly to our dispatch
                    team on {WHATSAPP_DISPLAY}.
                  </p>
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="mb-5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium"
                >
                  {errorMsg}
                </div>
              )}

              {submittedUrl && (
                <div className="mb-6 p-4 rounded-xl bg-[#E8F6FE] border border-[#6CC9F4] text-[#0E1745] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-sm font-semibold">
                    <CheckCircle2 className="w-5 h-5 text-[#16205C] shrink-0" />
                    <span>Booking summary prepared for WhatsApp!</span>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-[#16205C] text-white text-xs font-bold uppercase tracking-[0.12em] whitespace-nowrap text-center"
                  >
                    Open WhatsApp Now →
                  </a>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#16205C] mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Bilal Mahmood"
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#D4E3F0] text-[#16205C] text-sm placeholder:text-[#96A5B8] focus:outline-none focus:border-[#6CC9F4] focus:ring-2 focus:ring-[#6CC9F4]/25"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#16205C] mb-2"
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0300-1234567"
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#D4E3F0] text-[#16205C] text-sm placeholder:text-[#96A5B8] focus:outline-none focus:border-[#6CC9F4] focus:ring-2 focus:ring-[#6CC9F4]/25"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-car"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#16205C] mb-2"
                  >
                    Car Model *
                  </label>
                  <input
                    id="booking-car"
                    type="text"
                    value={carModel}
                    onChange={(e) => setCarModel(e.target.value)}
                    placeholder="e.g. Honda Civic RS / MG HS"
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#D4E3F0] text-[#16205C] text-sm placeholder:text-[#96A5B8] focus:outline-none focus:border-[#6CC9F4] focus:ring-2 focus:ring-[#6CC9F4]/25"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#16205C] mb-2"
                  >
                    Select Service / Package
                  </label>
                  <select
                    id="booking-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#D4E3F0] text-[#16205C] text-sm focus:outline-none focus:border-[#6CC9F4] focus:ring-2 focus:ring-[#6CC9F4]/25"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#16205C] mb-2"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#D4E3F0] text-[#16205C] text-sm focus:outline-none focus:border-[#6CC9F4] focus:ring-2 focus:ring-[#6CC9F4]/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-area"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#16205C] mb-2"
                  >
                    Area (Islamabad &amp; Rawalpindi)
                  </label>
                  <select
                    id="booking-area"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#D4E3F0] text-[#16205C] text-sm focus:outline-none focus:border-[#6CC9F4] focus:ring-2 focus:ring-[#6CC9F4]/25"
                  >
                    {SERVICE_AREAS.map((sec) => (
                      <option key={sec} value={sec}>
                        {sec}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs text-[#5C6B82]">
                  Zero upfront fee · Pay after final inspection
                </span>

                <button
                  type="submit"
                  className="btn-shine inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#16205C] text-white text-xs font-extrabold uppercase tracking-[0.16em] shadow-[0_14px_30px_rgba(22,32,92,0.24)] hover:bg-[#2E3C83] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-4 h-4" />
                  <span>SEND TO WHATSAPP</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
