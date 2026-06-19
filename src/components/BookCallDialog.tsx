import React, { useState } from "react";
import { X, Calendar, Clock, Sparkles, CheckCircle, Video, ShieldCheck } from "lucide-react";

interface BookCallDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookCallDialog({ isOpen, onClose }: BookCallDialogProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "General Export Rates",
    company: "",
    website: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const timeSlots = [
    "09:00 AM (UTC+5:30)",
    "11:00 AM (UTC+5:30)",
    "01:30 PM (UTC+5:30)",
    "03:30 PM (UTC+5:30)",
    "05:00 PM (UTC+5:30)"
  ];

  const handleNextStep = () => {
    if (!selectedDate || !selectedTimeSlot) {
      alert("Please select a date and an available time slot.");
      return;
    }
    setStep(2);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = (): boolean => {
    const tempErrors: Record<string, string> = {};
    if (!form.name.trim()) tempErrors.name = "Full name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) {
      tempErrors.email = "Please specify a valid email address";
    }
    if (!form.phone.trim()) tempErrors.phone = "Phone or WhatsApp is required";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStep(2); // In case we need more, let's show success!
    // Success flow triggers
    setBookingSuccess(true);
  };

  const [bookingSuccess, setBookingSuccess] = useState(false);

  return (
    <div className="fixed inset-0 z-110 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-dark-navy/65 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Dialog Card */}
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden max-w-lg w-full relative z-10 animate-scale-up font-sans border border-border-gray">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-navy to-dark-navy p-5 text-white flex justify-between items-center border-b border-white/10">
          <div className="flex items-center gap-2">
            <Video className="w-5 h-5 text-accent-orange" />
            <div>
              <h3 className="font-serif text-base md:text-lg font-bold">Schedule an Export Consultation</h3>
              <p className="text-[10px] text-white/70">Connect with our cargo logistic directors instantly</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-1 px-2 text-white/75 hover:text-white bg-white/5 hover:bg-white/10 rounded"
            aria-label="Close scheduler"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Screen */}
        {bookingSuccess ? (
          <div className="p-8 text-center space-y-4 animate-scale-up">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-500">
              <CheckCircle className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-serif text-xl font-bold text-primary-navy">Consultation Confirmed!</h4>
              <p className="text-xs text-text-gray mt-1 leading-relaxed">
                Your direct 1-to-1 video briefing with Asha Rudra Globals is scheduled for <strong>{selectedDate}</strong> at <strong>{selectedTimeSlot}</strong>.
              </p>
            </div>
            <div className="bg-bg-pale rounded-lg border border-border-gray p-4 text-left space-y-2 text-xs text-text-gray">
              <p>📍 <strong>Type:</strong> Google Meet (Invite dispatched to corporate email)</p>
              <p>💼 <strong>For Company:</strong> {form.company || "Independent Buyer"}</p>
              <p>💬 <strong>Agenda:</strong> Discussing custom FOB/CIF rate sheet for: {form.topic}</p>
            </div>
            <p className="text-[10px] text-text-gray">Please check your inbox (including spam) for calendar calendar attachments.</p>
            <button 
              onClick={() => {
                onClose();
                setStep(1);
                setBookingSuccess(false);
              }}
              className="bg-primary-navy hover:bg-dark-navy text-white text-xs px-6 py-2.5 font-semibold uppercase tracking-wider rounded transition-all w-full cursor-pointer"
            >
              Done, Close Scheduler
            </button>
          </div>
        ) : (
          /* Workflows Steps */
          <div>
            {step === 1 ? (
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-1.5 text-xs text-accent-orange font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" /> Step 1: Secure an export timezone slot
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-text-dark flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-accent-orange" /> Select Target Date:
                  </label>
                  <input 
                    type="date" 
                    min="2026-06-19"
                    max="2026-07-31"
                    name="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full text-xs font-sans rounded border border-border-gray p-2.5 focus:ring-1 focus:ring-accent-orange outline-hidden bg-white text-text-dark"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-text-dark flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-accent-orange" /> Select Available Time Slot:
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {timeSlots.map((slot, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedTimeSlot(slot)}
                        className={`text-xs p-2.5 text-left rounded border transition-all ${
                          selectedTimeSlot === slot 
                            ? "bg-accent-orange/10 border-accent-orange text-accent-orange font-bold font-sans"
                            : "bg-bg-pale border-border-gray text-text-gray hover:border-accent-orange hover:bg-white"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full mt-4 bg-accent-orange hover:bg-earth-orange text-white text-xs py-3 font-semibold uppercase tracking-wider rounded transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  Continue to Contact Details
                </button>
              </div>
            ) : (
              /* Step 2 Form details */
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="flex items-center gap-1.5 text-xs text-accent-orange font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" /> Step 2: Corporate Representative info
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-text-dark mb-1">Your Name *</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      placeholder="e.g. John Doe"
                      value={form.name}
                      onChange={handleFormChange}
                      className="w-full text-xs font-sans rounded border border-border-gray p-2 focus:ring-1 focus:ring-accent-orange outline-hidden bg-white text-text-dark"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-text-dark mb-1">Work Email *</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      placeholder="e.g. jdoe@firm.com"
                      value={form.email}
                      onChange={handleFormChange}
                      className="w-full text-xs font-sans rounded border border-border-gray p-2 focus:ring-1 focus:ring-accent-orange outline-hidden bg-white text-text-dark"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-text-dark mb-1">WhatsApp / Phone *</label>
                    <input 
                      type="text" 
                      name="phone"
                      required
                      placeholder="e.g. +1 555-0199"
                      value={form.phone}
                      onChange={handleFormChange}
                      className="w-full text-xs font-sans rounded border border-border-gray p-2 focus:ring-1 focus:ring-accent-orange outline-hidden bg-white text-text-dark"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-text-dark mb-1">Inquiry Category</label>
                    <select
                      name="topic"
                      value={form.topic}
                      onChange={handleFormChange}
                      className="w-full text-xs font-sans rounded border border-border-gray p-2 focus:ring-1 focus:ring-accent-orange outline-hidden bg-white text-text-dark"
                    >
                      <option value="Grains & Cereals Bulk">Grains & Cereals Bulk</option>
                      <option value="Basmati Rice MOQ">Basmati Rice MOQ</option>
                      <option value="Spices CIF Rate Sheets">Spices CIF Rate Sheets</option>
                      <option value="Fresh Produce Air Cargo">Fresh Produce Air Cargo</option>
                      <option value="General Distribution Alliance">General Distribution Alliance</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-text-dark mb-1">Company Name</label>
                    <input 
                      type="text" 
                      name="company"
                      placeholder="e.g. InterContinental Food S.A."
                      value={form.company}
                      onChange={handleFormChange}
                      className="w-full text-xs font-sans rounded border border-border-gray p-2 focus:ring-1 focus:ring-accent-orange outline-hidden bg-white text-text-dark"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-text-dark mb-1">Corporate Website</label>
                    <input 
                      type="text" 
                      name="website"
                      placeholder="e.g. www.intercontinentalfood.com"
                      value={form.website}
                      onChange={handleFormChange}
                      className="w-full text-xs font-sans rounded border border-border-gray p-2 focus:ring-1 focus:ring-accent-orange outline-hidden bg-white text-text-dark"
                    />
                  </div>
                </div>

                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 bg-bg-pale hover:bg-border-gray/30 border border-border-gray text-text-gray text-xs py-3 font-semibold uppercase tracking-wider rounded transition-all cursor-pointer"
                  >
                    Back to Date
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-accent-orange hover:bg-earth-orange text-white text-xs py-3 font-semibold uppercase tracking-wider rounded transition-all cursor-pointer"
                  >
                    Generate Appointment
                  </button>
                </div>

                <div className="text-[10px] text-text-gray flex justify-center items-center gap-1 pt-1 border-t border-border-gray">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Authorized B2B Export Safe Gateway
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
