import React, { useState } from "react";
import { X, Send, CheckCircle2, Package, Globe, Anchor, ShieldCheck, Mail, ArrowRight } from "lucide-react";
import { ProductCategory, LeadRequest } from "../types";

interface ProductDrawerProps {
  category: ProductCategory | null;
  onClose: () => void;
  onBookCallClick: () => void;
}

export default function ProductDrawer({ category, onClose, onBookCallClick }: ProductDrawerProps) {
  const [leadForm, setLeadForm] = useState<LeadRequest>({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    productInterest: "",
    message: "",
    destinationCountry: ""
  });
  
  const [successMsg, setSuccessMsg] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!category) return null;

  const validate = (): boolean => {
    const tempErrors: Record<string, string> = {};
    if (!leadForm.fullName.trim()) tempErrors.fullName = "Full name is required";
    if (!leadForm.email.trim() || !/\S+@\S+\.\S+/.test(leadForm.email)) {
      tempErrors.email = "Please specify a valid email address";
    }
    if (!leadForm.phone.trim()) tempErrors.phone = "Phone/WhatsApp is required";
    if (!leadForm.destinationCountry.trim()) tempErrors.destinationCountry = "Destination harbor/country is required";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setLeadForm({
      ...leadForm,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSuccessMsg(true);
    setTimeout(() => {
      setSuccessMsg(false);
      setLeadForm({
        fullName: "",
        companyName: "",
        email: "",
        phone: "",
        productInterest: "",
        message: "",
        destinationCountry: ""
      });
      onClose();
    }, 3800);
  };

  return (
    <div className="fixed inset-0 z-100 flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-dark-navy/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Slide Drawer Content */}
      <div className="relative w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col z-10 animate-slide-left overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-primary-navy col-span-full text-white p-6 flex justify-between items-center border-b border-white/10 z-10">
          <div>
            <span className="text-xs text-accent-orange font-semibold uppercase tracking-widest font-sans">Corporate Spec Sheet</span>
            <h3 className="text-xl md:text-2xl font-serif font-bold mt-1 text-white">{category.title}</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-white/70 hover:text-white bg-white/5 hover:bg-white/10 rounded transition-all"
            aria-label="Close specification sheet"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-6 md:p-8 space-y-8 flex-1">
          {/* Main Visual */}
          <div className="relative h-48 md:h-56 overflow-hidden rounded">
            <img 
              src={category.image} 
              alt={category.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/80 via-dark-navy/30 to-transparent flex items-end p-4">
              <p className="text-white/90 text-sm italic font-sans">{category.shortDesc}</p>
            </div>
          </div>

          {/* Description Section */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg text-primary-navy font-bold border-b border-border-gray pb-2">Global Sourcing Overview</h4>
            <p className="text-sm text-text-gray font-sans leading-relaxed">
              {category.longDesc}
            </p>
          </div>

          {/* Product Cards Grid */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-primary-navy font-bold border-b border-border-gray pb-2 flex items-center gap-2">
              <Package className="w-5 h-5 text-accent-orange" /> Sourced Product Specifications
            </h4>
            
            <div className="space-y-4">
              {category.products.map((p, pIdx) => (
                <div key={pIdx} className="border border-border-gray bg-bg-pale rounded p-4 md:p-5 space-y-3">
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <div>
                      <h5 className="font-serif font-bold text-base text-primary-navy">{p.name}</h5>
                      {p.variety && (
                        <span className="text-xs text-accent-orange font-semibold font-sans">{p.variety}</span>
                      )}
                    </div>
                    <span className="text-xs bg-primary-navy/5 text-primary-navy border border-primary-navy/15 px-2.5 py-1 font-semibold rounded font-sans uppercase tracking-wider">
                      MOQ: {p.moq}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs text-text-gray pt-2 border-t border-border-gray/55 font-sans">
                    <div className="flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-earth-orange" />
                      <span><strong>Origin:</strong> {p.origin}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Anchor className="w-3.5 h-3.5 text-earth-orange" />
                      <span><strong>Outer Packing:</strong> {p.packaging}</span>
                    </div>
                  </div>

                  {/* Specification points */}
                  <div className="space-y-1.5 pt-2">
                    <p className="text-[11px] font-semibold text-primary-navy font-sans tracking-wide uppercase">Analyzed Standards (SGS/Bureau Veritas Standard):</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
                      {p.specs.map((spec, specIdx) => (
                        <li key={specIdx} className="text-xs text-text-gray flex items-center gap-1.5 font-sans leading-relaxed">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Inquiry B2B Form */}
          <div className="bg-primary-navy text-white rounded p-5 space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 text-[80px] pointer-events-none">📬</div>
            <div>
              <h4 className="font-serif text-lg font-bold">Request B2B FOB/CIF Quotation</h4>
              <p className="text-xs text-white/70 font-sans mt-1">Submit your specification and packing requirements for a custom rate sheet</p>
            </div>

            {successMsg ? (
              <div className="bg-emerald-650/20 border border-emerald-500 rounded p-6 text-center text-white space-y-2 animate-scale-up">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h5 className="font-serif font-bold text-lg">Inquiry Successfully Routed</h5>
                <p className="text-xs text-white/80 font-sans leading-relaxed">
                  Thank you! Your quotation request has been placed onto our export registry system. Our team will prepare the custom rate structure and contact you within 2 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-3 text-text-dark font-sans text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-white mb-1 font-semibold text-[11px]">Full Name *</label>
                    <input 
                      type="text" 
                      name="fullName"
                      value={leadForm.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Jean Dupont"
                      className="w-full bg-white rounded border border-white/20 px-3 py-2 text-text-dark focus:ring-1 focus:ring-accent-orange outline-hidden"
                    />
                    {errors.fullName && <p className="text-red-400 text-[10px] mt-0.5">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-white mb-1 font-semibold text-[11px]">Company Name</label>
                    <input 
                      type="text" 
                      name="companyName" 
                      value={leadForm.companyName}
                      onChange={handleInputChange}
                      placeholder="e.g. Global Agri Import Ltd"
                      className="w-full bg-white rounded border border-white/20 px-3 py-2 text-text-dark focus:ring-1 focus:ring-accent-orange outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-white mb-1 font-semibold text-[11px]">Corporate Email *</label>
                    <input 
                      type="email" 
                      name="email"
                      value={leadForm.email}
                      onChange={handleInputChange}
                      placeholder="e.g. import@globalagri.com"
                      className="w-full bg-white rounded border border-white/20 px-3 py-2 text-text-dark focus:ring-1 focus:ring-accent-orange outline-hidden"
                    />
                    {errors.email && <p className="text-red-400 text-[10px] mt-0.5">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-white mb-1 font-semibold text-[11px]">WhatsApp / Phone *</label>
                    <input 
                      type="text" 
                      name="phone"
                      value={leadForm.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +33 612 345 678"
                      className="w-full bg-white rounded border border-white/20 px-3 py-2 text-text-dark focus:ring-1 focus:ring-accent-orange outline-hidden"
                    />
                    {errors.phone && <p className="text-red-400 text-[10px] mt-0.5">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-white mb-1 font-semibold text-[11px]">Required Grade / Product Interested *</label>
                    <select
                      name="productInterest"
                      value={leadForm.productInterest || pIdxSelect(category)}
                      onChange={handleInputChange}
                      className="w-full bg-white rounded border border-white/20 px-3 py-2 text-text-dark font-sans focus:ring-1 focus:ring-accent-orange outline-hidden"
                    >
                      {category.products.map((p, idx) => (
                        <option key={idx} value={p.name}>{p.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-white mb-1 font-semibold text-[11px]">Discharge Port & Country *</label>
                    <input 
                      type="text" 
                      name="destinationCountry"
                      value={leadForm.destinationCountry}
                      onChange={handleInputChange}
                      placeholder="e.g. Rotterdam, Netherlands"
                      className="w-full bg-white rounded border border-white/20 px-3 py-2 text-text-dark focus:ring-1 focus:ring-accent-orange outline-hidden"
                    />
                    {errors.destinationCountry && <p className="text-red-400 text-[10px] mt-0.5">{errors.destinationCountry}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-white mb-1 font-semibold text-[11px]">Instructions / Custom Specs</label>
                  <textarea 
                    name="message"
                    rows={2}
                    value={leadForm.message}
                    onChange={handleInputChange}
                    placeholder="Provide container configuration, phytosanitary requirements, or bulk sizing..."
                    className="w-full bg-white rounded border border-white/20 px-3 py-2 text-text-dark focus:ring-1 focus:ring-accent-orange outline-hidden"
                  />
                </div>

                <div className="pt-2 flex justify-between items-center">
                  <span className="text-[10px] text-white/60 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Secure SSL Data Transfer
                  </span>
                  <button 
                    type="submit"
                    className="bg-accent-orange hover:bg-earth-orange text-white px-5 py-2.5 font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    Submit Bulk RFP <Send className="w-3 h-3 text-white" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-bg-pale border-t border-border-gray p-5 text-center flex justify-between items-center sticky bottom-0 z-10 font-sans">
          <span className="text-xs text-text-gray flex items-center gap-1">
            <Mail className="w-3.5 h-3.5 text-accent-orange" /> import@asharudraglobals.com
          </span>
          <button 
            type="button"
            onClick={onBookCallClick}
            className="text-accent-orange font-bold text-xs flex items-center gap-1 hover:underline"
          >
            Schedule Live Call &gt;
          </button>
        </div>
      </div>
    </div>
  );
}

function pIdxSelect(category: ProductCategory): string {
  return category.products.length > 0 ? category.products[0].name : "";
}
