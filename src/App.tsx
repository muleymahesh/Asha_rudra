import { useState, useEffect } from "react";
import { 
  Phone, 
  Mail, 
  Globe, 
  Menu, 
  X, 
  ArrowRight, 
  Star, 
  Sparkles, 
  MapPin, 
  ChevronRight, 
  Calendar,
  Clock,
  ExternalLink,
  Layers,
  Award,
  BookOpen,
  CheckCircle2,
  Trash2,
  Check
} from "lucide-react";

import { CATEGORIES, REVIEWS } from "./data";
import { ProductCategory } from "./types";
import ProductDrawer from "./components/ProductDrawer";
import BookCallDialog from "./components/BookCallDialog";
import WPIntegrationGuide from "./components/WPIntegrationGuide";
import ScrollAnimate from "./components/ScrollAnimate";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(null);
  const [isBookCallOpen, setIsBookCallOpen] = useState(false);
  const [isWPOpen, setIsWPOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab ] = useState("home");
  const [scrollPercent, setScrollPercent] = useState(0);

  // Track scroll for a fun precision progress bar, matching mockup's scroll indicator
  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollPercent(scrolled);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCategoryClick = (id: string) => {
    const cat = CATEGORIES.find(c => c.id === id);
    if (cat) {
      setSelectedCategory(cat);
    }
  };

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="bg-bg-pale text-text-dark font-sans relative min-h-screen selection:bg-accent-orange selection:text-white">
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-accent-orange z-110 transition-all duration-100 ease-out" 
        style={{ width: `${scrollPercent}%` }}
      />

      {/* Top Utility Bar */}
      <div className="bg-dark-navy text-white text-xs py-2.5 hidden md:block border-b border-white/5 font-sans">
        <div className="max-w-[1280px] mx-auto px-6 h-full flex justify-between items-center tracking-wider font-sans font-medium">
          <div className="flex gap-6 items-center">
            <a href="tel:+919876543210" className="flex items-center gap-1.5 hover:text-accent-orange transition-colors">
              <Phone className="w-3.5 h-3.5 text-accent-orange" /> +91 98765 43210
            </a>
            <a href="mailto:export@asharudraglobals.com" className="flex items-center gap-1.5 hover:text-accent-orange transition-colors">
              <Mail className="w-3.5 h-3.5 text-accent-orange" /> export@asharudraglobals.com
            </a>
          </div>
          <div className="flex gap-5 items-center">
            <span className="text-[11px] font-sans tracking-wide">Exporting Goodness from India to 40+ Countries</span>
            <div className="flex gap-2 items-center text-accent-orange">
              <Globe className="w-3.5 h-3.5 animate-spin-slow" />
              <span className="text-[10px] text-white/80 font-mono uppercase bg-white/5 px-2 py-0.5 rounded">ISO 9001:2015</span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Navigation Header */}
      <header className="bg-white sticky top-0 border-b border-border-gray/70 z-90 shadow-xs backdrop-blur-md bg-white/95">
        <nav className="flex justify-between items-center max-w-[1280px] mx-auto px-6 h-20">
          {/* Logo */}
          <div 
            onClick={() => scrollToSection("home")}
            className="text-xl md:text-2xl font-serif font-bold text-primary-navy tracking-tight cursor-pointer flex items-center gap-1.5"
          >
            Asha Rudra <span className="text-accent-orange font-bold font-serif">Globals</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-bold">
            <button 
              onClick={() => scrollToSection("home")}
              className={`pb-1 border-b-2 transition-all cursor-pointer ${
                activeTab === "home" 
                  ? "text-accent-orange border-accent-orange" 
                  : "text-text-gray border-transparent hover:text-accent-orange"
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection("about")}
              className={`pb-1 border-b-2 transition-all cursor-pointer ${
                activeTab === "about" 
                  ? "text-accent-orange border-accent-orange" 
                  : "text-text-gray border-transparent hover:text-accent-orange"
              }`}
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection("categories")}
              className={`pb-1 border-b-2 transition-all cursor-pointer ${
                activeTab === "categories" 
                  ? "text-accent-orange border-accent-orange" 
                  : "text-text-gray border-transparent hover:text-accent-orange"
              }`}
            >
              Services / Products
            </button>
            <button 
              onClick={() => scrollToSection("testimonials")}
              className={`pb-1 border-b-2 transition-all cursor-pointer ${
                activeTab === "testimonials" 
                  ? "text-accent-orange border-accent-orange" 
                  : "text-text-gray border-transparent hover:text-accent-orange"
              }`}
            >
              Listings
            </button>
            <button 
              onClick={() => scrollToSection("footer-target")}
              className={`pb-1 border-b-2 transition-all cursor-pointer ${
                activeTab === "footer-target" 
                  ? "text-accent-orange border-accent-orange" 
                  : "text-text-gray border-transparent hover:text-accent-orange"
              }`}
            >
              Contact
            </button>
          </div>

          {/* Action Call Button */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => setIsBookCallOpen(true)}
              className="bg-accent-orange hover:bg-earth-orange text-white text-xs uppercase tracking-widest font-bold px-6 py-3 transition-colors duration-150 cursor-pointer select-none active:scale-95"
            >
              Book a Call
            </button>
          </div>

          {/* Mobile Hamburguer */}
          <div className="block md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1 px-2.5 bg-neutral-100 hover:bg-neutral-200 text-text-dark border border-neutral-200 transition-all rounded"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-border-gray px-6 py-5 space-y-4 shadow-lg animate-fade-in font-sans">
            <div className="flex flex-col gap-4 text-xs font-bold uppercase tracking-widest">
              <button 
                onClick={() => scrollToSection("home")}
                className="text-left py-2 hover:text-accent-orange"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="text-left py-2 hover:text-accent-orange"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("categories")}
                className="text-left py-2 hover:text-accent-orange"
              >
                Services / Products
              </button>
              <button 
                onClick={() => scrollToSection("testimonials")}
                className="text-left py-2 hover:text-accent-orange"
              >
                Listings
              </button>
              <button 
                onClick={() => scrollToSection("footer-target")}
                className="text-left py-2 hover:text-accent-orange"
              >
                Contact
              </button>
            </div>
            <div className="pt-4 border-t border-border-gray flex flex-col gap-3">
              <a href="tel:+919876543210" className="flex items-center gap-2 text-xs text-text-gray tracking-wide">
                <Phone className="w-4 h-4 text-accent-orange" /> +91 98765 43210
              </a>
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsBookCallOpen(true);
                }}
                className="w-full bg-accent-orange text-white text-xs font-bold uppercase tracking-widest py-3 text-center"
              >
                Book a Call
              </button>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section id="home" className="relative min-h-[600px] md:h-[650px] overflow-hidden flex items-center bg-[#071322]">
        <div className="absolute inset-0 z-0 select-none">
          <img 
            className="w-full h-full object-cover opacity-35 filter brightness-90 md:scale-105 transition-all duration-[8000ms]" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSwK-kkJ4KL2BVVpfyQicr7DjzWuYugLPO-IWW-3Ou1euyAsE85robOWSqgKuZeNgHGz2iufSHFHDYNlgtUBcGrwMwnyK8RerSDgcFpio4SUW44rn8lTspNC99ghwdl5MeY7ZiZAyjXA5AwJ2pAj_9Wgki1LYDunEi05Om9U9xa8GKiqQfzq_isuXeR7DXeLZmGuQfYAMjDT9-amKEzfXtZ3aHcFEdhNtmcDUUgQPNOZlBx1RCLZdxg0ZkVG3aR3xS3Dy-4cmJysQ"
            alt="Commercial shipping port visual heritage export"
          />
          {/* Elegant deep gradient layout backing */}
          <div className="absolute inset-0 bg-gradient-to-r from-dark-navy via-dark-navy/85 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#071322] via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-6 w-full py-16 md:py-0">
          <div className="max-w-3xl text-white">
            <span className="inline-block text-accent-orange font-sans text-xs md:text-sm font-bold tracking-[0.25em] mb-4 uppercase">
              TRUSTED AGRI EXPORTERS FROM INDIA
            </span>
            <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-[1.12] text-white">
              Bringing India’s Finest <br className="hidden md:inline" /> Agri Products to the <span className="text-accent-orange font-serif">World</span>
            </h1>
            <p className="font-sans text-sm md:text-base text-neutral-300 mb-8 max-w-xl leading-relaxed">
              Asha Rudra Globals is a Nashik-based agri-export powerhouse delivering premium quality farm products to over 40+ countries with absolute trust and operational transparency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection("categories")}
                className="bg-accent-orange hover:bg-earth-orange text-white px-8 py-4 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer select-none"
              >
                EXPLORE PRODUCTS <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setIsBookCallOpen(true)}
                className="border border-white hover:bg-white hover:text-dark-navy text-white px-8 py-4 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer text-center select-none"
              >
                BOOK A CALL
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* STATS FLOATING RIBBON */}
      <ScrollAnimate className="relative z-20 -mt-10 md:-mt-16 max-w-[1100px] mx-auto px-4">
        <div className="bg-white border border-border-gray shadow-xl rounded grid grid-cols-2 md:grid-cols-4 divide-x divide-border-gray py-6 md:py-8 font-sans">
          <div className="px-3 md:px-6 text-center flex flex-col items-center">
            <div className="w-10 h-10 bg-accent-orange/10 rounded-full flex items-center justify-center text-accent-orange mb-2">
              <MapPin className="w-5 h-5" />
            </div>
            <span className="block font-serif text-sm md:text-base font-bold text-primary-navy">ORIGIN</span>
            <span className="text-text-gray text-xs font-sans tracking-wide">Proudly from India</span>
          </div>

          <div className="px-3 md:px-6 text-center flex flex-col items-center">
            <div className="w-10 h-10 bg-accent-orange/10 rounded-full flex items-center justify-center text-accent-orange mb-2">
              <Layers className="w-5 h-5" />
            </div>
            <span className="block font-serif text-sm md:text-base font-bold text-primary-navy">PRODUCTS</span>
            <span className="text-text-gray text-xs font-sans tracking-wide">Wide Range of Agri</span>
          </div>

          <div className="px-3 md:px-6 text-center flex flex-col items-center">
            <div className="w-10 h-10 bg-accent-orange/10 rounded-full flex items-center justify-center text-accent-orange mb-2">
              <Globe className="w-5 h-5" />
            </div>
            <span className="block font-serif text-sm md:text-base font-bold text-primary-navy">REACH</span>
            <span className="text-text-gray text-xs font-sans tracking-wide">40+ Countries</span>
          </div>

          <div className="px-3 md:px-6 text-center flex flex-col items-center">
            <div className="w-10 h-10 bg-accent-orange/10 rounded-full flex items-center justify-center text-accent-orange mb-2">
              <Award className="w-5 h-5" />
            </div>
            <span className="block font-serif text-sm md:text-base font-bold text-primary-navy">QUALITY</span>
            <span className="text-text-gray text-xs font-sans tracking-wide">Premium Standard</span>
          </div>
        </div>
      </ScrollAnimate>

      {/* PRODUCT CATEGORIES BENTO GRID */}
      <section id="categories" className="py-20 md:py-28 bg-bg-pale">
        <div className="max-w-[1280px] mx-auto px-6">
          <ScrollAnimate>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
              <div>
                <span className="text-earth-orange font-sans text-xs font-bold tracking-[0.2em] uppercase">What We Export</span>
                <h2 className="font-serif text-2xl md:text-4xl text-primary-navy font-bold mt-2">Our Product Categories</h2>
              </div>
              <button 
                onClick={() => scrollToSection("categories")}
                className="bg-primary-navy hover:bg-dark-navy text-white text-xs uppercase tracking-widest font-bold px-6 py-3.5 flex items-center gap-2 transition-all cursor-pointer text-center"
              >
                VIEW ALL LISTINGS <ExternalLink className="w-4 h-4 text-white" />
              </button>
            </div>
          </ScrollAnimate>

          {/* Bento boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat, idx) => (
              <ScrollAnimate key={cat.id}>
                <div 
                  onClick={() => setSelectedCategory(cat)}
                  className="group bg-white border border-border-gray p-6.5 hover:border-accent-orange transition-all duration-300 flex flex-col justify-between h-full cursor-pointer relative top-0 hover:-top-1 hover:shadow-lg rounded"
                >
                  <div>
                    {/* Decorative Icon block */}
                    <div className="bg-bg-pale p-3.5 w-14 h-14 flex items-center justify-center mb-6 border border-border-gray group-hover:bg-accent-orange group-hover:border-accent-orange group-hover:text-white text-accent-orange transition-colors">
                      {getCategoryIcon(cat.icon)}
                    </div>
                    <h3 className="font-serif text-lg md:text-xl font-bold mb-3 text-primary-navy group-hover:text-accent-orange transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-text-gray text-xs md:text-sm mb-6 leading-relaxed">
                      {cat.shortDesc}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-border-gray/50 mt-auto">
                    <span className="text-accent-orange text-[11px] font-sans font-bold uppercase tracking-widest flex items-center gap-1 group-hover:gap-2 transition-all">
                      EXPLORE SPECS <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-[10px] text-text-gray/50 font-mono">0{idx + 1} / 06</span>
                  </div>
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT US / QUALITY FOCUS */}
      <section id="about" className="py-20 md:py-24 bg-white border-y border-border-gray font-sans">
        <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          
          {/* Left image stack */}
          <ScrollAnimate className="relative">
            <div className="aspect-square md:max-w-md lg:max-w-none bg-primary-navy/5 overflow-hidden border border-border-gray">
              <img 
                className="w-full h-full object-cover grayscale-10 transition-all duration-700 hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYUIx6qzPRviOu2Jjfo-YnnC217LIk6X0eSvEdb4NGzReJLS791GItPO51NWieBRVXdaMR_YILCXVpIuUdY2EQCExJz1W9xzjwIzPRkQaFFKxe0y4k2ZfRTKVTIp5bS9ISLSp_2nQoBgBoFDGAdqeK1ab6jzKl2awZCnUx0s--n5HVynDw6iHodvRFq52ybpKWlXza2UA8dYD4ZHTsaj1NVQUYkbsfTfOxBrIZGonHWeX8vLHvqWUgB5hWbK02WJzQkibSuD9cq54"
                alt="Farmer harvested hands wheat grain supply"
              />
            </div>
            {/* 10+ Years Badge overlay */}
            <div className="absolute -bottom-6 -right-4 md:-bottom-8 md:-right-6 bg-accent-orange p-6 md:p-8 text-white max-w-xs shadow-xl hidden sm:block">
              <p className="font-serif text-3xl md:text-4xl font-bold leading-none mb-1">10+</p>
              <p className="font-sans text-[10px] uppercase tracking-[0.25em] font-extrabold whitespace-nowrap">Years of Excellence</p>
            </div>
          </ScrollAnimate>

          {/* Right side information details */}
          <ScrollAnimate className="space-y-6">
            <div>
              <span className="text-earth-orange font-sans text-xs font-bold tracking-[0.2em] uppercase">About Us</span>
              <h2 className="font-serif text-2xl md:text-4xl text-primary-navy font-bold mt-2">Why Asha Rudra Globals?</h2>
            </div>
            <p className="text-sm md:text-base text-text-gray font-sans leading-relaxed">
              We are more than generic grain shippers; we are active stakeholders in your wholesale food supply chain success. Sourcing directly from the rich farm belts of Maharashtra and Punjab, our strict logistical supervision guarantees freshness and conformity to global standards.
            </p>

            <ul className="space-y-5">
              <li className="flex items-start gap-3.5">
                <div className="bg-accent-orange/15 p-1.5 rounded-full text-accent-orange shrink-0">
                  <CheckCircle2 className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-primary-navy">Strict Scientific Quality Control</h4>
                  <p className="text-xs text-text-gray mt-0.5">Every consignment undergoes multi-parameter optical sorting and laboratory heavy-metal analysis before harbor logistics dispatch.</p>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <div className="bg-accent-orange/15 p-1.5 rounded-full text-accent-orange shrink-0">
                  <CheckCircle2 className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-primary-navy">Global Marine Freight Expertise</h4>
                  <p className="text-xs text-text-gray mt-0.5">FOB, CIF, and CFR structures managed skillfully with Tier-1 freight companies to avoid unexpected demurrage and custom bottlenecks.</p>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <div className="bg-accent-orange/15 p-1.5 rounded-full text-accent-orange shrink-0">
                  <CheckCircle2 className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-primary-navy">Sustainable Sourcing Ecosystem</h4>
                  <p className="text-xs text-text-gray mt-0.5">Empowering marginalized farmer clans with digital fair-wage systems, guaranteeing pesticide-residue control throughout harvest.</p>
                </div>
              </li>
            </ul>

            <div className="pt-4 flex flex-wrap gap-4">
              <button 
                onClick={() => setIsBookCallOpen(true)}
                className="bg-primary-navy hover:bg-dark-navy text-white text-xs uppercase tracking-widest font-bold px-8 py-4 transition-all cursor-pointer select-none"
              >
                KNOW MORE ABOUT US
              </button>
              <button 
                onClick={() => setIsWPOpen(true)}
                className="bg-accent-orange/10 hover:bg-accent-orange/20 border border-accent-orange/30 text-accent-orange text-xs uppercase tracking-widest font-bold px-6 py-3.5 rounded transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Layers className="w-4 h-4" /> Wordpress Guide
              </button>
            </div>
          </ScrollAnimate>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-20 md:py-24 bg-bg-pale relative overflow-hidden">
        {/* Giant Quote icon in background */}
        <div className="absolute top-10 right-10 leading-none select-none text-neutral-200/40 text-[200px] md:text-[300px] font-serif pointer-events-none">
          ”
        </div>

        <ScrollAnimate className="max-w-[1280px] mx-auto px-6 text-center mb-16 relative z-10">
          <span className="text-earth-orange font-sans text-xs font-bold tracking-[0.2em] uppercase">Client Testimonials</span>
          <h2 className="font-serif text-2xl md:text-4xl text-primary-navy font-bold mt-2">What Our Partners Say</h2>
        </ScrollAnimate>

        <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {REVIEWS.map((rev) => (
            <ScrollAnimate 
              key={rev.id}
              className={rev.id === 2 ? "md:scale-105" : ""}
            >
              <div 
                className={`bg-white p-8 md:p-10 border transition-all duration-300 relative flex flex-col justify-between h-full ${
                  rev.id === 2 
                    ? "border-accent-orange shadow-2xl md:bg-dark-navy md:text-white" 
                    : "border-border-gray shadow-xs text-text-dark"
                }`}
              >
                <div>
                  {/* Stars Indicator */}
                  <div className="flex gap-1.5 mb-6 text-accent-orange">
                    {[...Array(rev.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent-orange" />
                    ))}
                  </div>
                  
                  <p className={`font-serif italic text-sm md:text-base leading-relaxed mb-8 ${rev.id === 2 ? 'text-neutral-200' : 'text-text-gray'}`}>
                    "{rev.text}"
                  </p>
                </div>

                <div className={`border-t pt-5 mt-auto flex justify-between items-center ${rev.id === 2 ? 'border-white/10' : 'border-border-gray/70'}`}>
                  <div>
                    <h5 className="font-serif font-bold text-sm">{rev.author}</h5>
                    <p className={`text-[11px] uppercase tracking-wider mt-0.5 ${rev.id === 2 ? 'text-neutral-400' : 'text-text-gray/80'}`}>
                      {rev.role}
                    </p>
                  </div>
                  <span className={`text-[10px] font-sans px-2.5 py-1 rounded-sm uppercase font-bold tracking-wider ${rev.id === 2 ? 'bg-white/10 text-accent-orange' : 'bg-primary-navy/5 text-primary-navy'}`}>
                    {rev.country.split(",")[0]}
                  </span>
                </div>
              </div>
            </ScrollAnimate>
          ))}
        </div>
      </section>

      {/* GLOBAL REACH WORLD MAP BANNER */}
      <section className="py-20 bg-primary-navy relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover opacity-15 filter grayscale contrast-125" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6fd4nJuF4ufzE5fgw6_laVb-pqr76CTBhjYDq1RprlU_h7Z_AjZH5ov9WwUVlaeARNGDCbZ7PIaphH5APH4B9n3X9sBmcskHUYFatt5OmPIGmhaeJiQQTGukItqusih18ISbH9POJgBlbMMIwer2fMV32Pj8tS-BCoEMfZTMUmsTM0MwRKTz9qJvRG2IZld4Ba7vHmkqeuYRYUgp3Kggs7B9vqeUqoKvERq59Hcdp1Z9fzpEL5vK8llaONbL5r4uZAKcqQfMQ0vo"
            alt="World trade route global reach"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-navy/95 via-primary-navy/70 to-[#071322]"></div>
        </div>

        <ScrollAnimate className="relative z-10 max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 text-center lg:text-left text-white max-w-2xl">
            <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl text-white font-bold mb-4 leading-tight">
              Ready to Import Premium Agri Products from India?
            </h3>
            <p className="text-sm text-neutral-300 font-sans">
              Let's build a reliable supply partnership. Get in touch with our operations experts today for a transparent, real-time CIF quote to your discharge port.
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <button 
              onClick={() => setIsBookCallOpen(true)}
              className="bg-accent-orange hover:bg-earth-orange text-white text-xs uppercase tracking-widest font-bold px-10 py-5 shadow-lg shadow-black/20 transition-all select-none cursor-pointer active:scale-95 text-center whitespace-nowrap"
            >
              BOOK A CALL NOW
            </button>
          </div>
        </ScrollAnimate>
      </section>

      {/* FOOTER */}
      <footer id="footer-target" className="bg-dark-navy text-white pt-20 pb-8 relative border-t border-white/5 font-sans">
        <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-5">
            <div className="text-xl md:text-2xl font-serif font-bold text-accent-orange">
              Asha Rudra <span className="text-white font-serif font-bold">Globals</span>
            </div>
            <p className="text-xs text-neutral-400 font-sans leading-relaxed">
              A trusted agricultural exports powerhouse headquartered in Nashik, Maharashtra, India. Delivering premium-grade parboiled cereals, grains, oilseeds, spices, and fresh fruits to over 40+ destinations with transparent billing and strict container supervision.
            </p>
            <div className="flex gap-3 text-white">
              <span className="text-[10px] bg-white/5 border border-white/15 px-3 py-1 font-mono tracking-wider">APEDA MEMBER</span>
              <span className="text-[10px] bg-white/5 border border-white/15 px-3 py-1 font-mono tracking-wider">FIEO REGISTERED</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2.5">
            <h4 className="text-neutral-100 text-xs font-bold uppercase tracking-widest mb-6 font-sans">Quick Links</h4>
            <ul className="space-y-3.5 text-xs text-neutral-400 font-sans">
              <li>
                <button 
                  onClick={() => scrollToSection("home")} 
                  className="hover:text-accent-orange transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-accent-orange" /> Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("about")} 
                  className="hover:text-accent-orange transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-accent-orange" /> About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("categories")} 
                  className="hover:text-accent-orange transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-accent-orange" /> Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("testimonials")} 
                  className="hover:text-accent-orange transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-accent-orange" /> Listings
                </button>
              </li>
            </ul>
          </div>

          {/* Products Column */}
          <div className="lg:col-span-2.5">
            <h4 className="text-neutral-100 text-xs font-bold uppercase tracking-widest mb-6 font-sans">Our Products</h4>
            <ul className="space-y-3.5 text-xs text-neutral-400 font-sans">
              {CATEGORIES.map(cat => (
                <li key={cat.id}>
                  <button 
                    onClick={() => handleCategoryClick(cat.id)}
                    className="hover:text-accent-orange transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-accent-orange" /> {cat.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-neutral-100 text-xs font-bold uppercase tracking-widest mb-6 font-sans">Contact Info</h4>
            <ul className="space-y-4 text-xs text-neutral-400 font-sans">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Asha Rudra Globals,<br />Nashik, Maharashtra, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent-orange shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent-orange shrink-0" />
                <span>export@asharudraglobals.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-accent-orange shrink-0" />
                <span>Mon - Sat: 9:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright segment */}
        <div className="max-w-[1280px] mx-auto px-6 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-neutral-400 font-sans">
          <p>© 2026 Asha Rudra Globals. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors">Terms &amp; Conditions</a>
          </div>
        </div>
      </footer>

      {/* FLOATING WORDPRESS INTEGRATION BADGE */}
      <div className="fixed bottom-6 left-6 z-90 shadow-2xl">
        <button 
          onClick={() => setIsWPOpen(!isWPOpen)}
          className="bg-primary-navy hover:bg-dark-navy text-white px-4 py-3 text-xs font-bold uppercase tracking-widest rounded-full transition-all flex items-center gap-2 select-none active:scale-95 cursor-pointer border border-[#ffffff15]"
        >
          {isWPOpen ? <X className="w-4 h-4 text-accent-orange" /> : <Layers className="w-4 h-4 text-accent-orange animate-pulse" />}
          <span>{isWPOpen ? "Close Guide" : "WordPress Setup Guide"}</span>
        </button>
      </div>

      {/* WORDPRESS INTEGRATION GUIDE DRAWER PANEL */}
      {isWPOpen && (
        <div className="fixed inset-0 z-100 flex justify-start">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-dark-navy/60 backdrop-blur-xs" onClick={() => setIsWPOpen(false)} />
          {/* Slider content */}
          <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col z-10 animate-slide-right overflow-y-auto">
            <div className="p-4 bg-primary-navy col-span-full border-b border-white/10 flex justify-between items-center text-white sticky top-0 z-10">
              <span className="font-serif font-bold text-sm text-white">WP Astra &amp; Elementor Syncer</span>
              <button 
                onClick={() => setIsWPOpen(false)}
                className="p-1 px-2.5 bg-white/10 hover:bg-white/20 text-white rounded text-xs uppercase font-serif"
              >
                Close
              </button>
            </div>
            <div className="p-4 flex-1">
              <WPIntegrationGuide />
            </div>
          </div>
        </div>
      )}

      {/* DRAWERS & MODALS */}
      <ProductDrawer 
        category={selectedCategory} 
        onClose={() => setSelectedCategory(null)}
        onBookCallClick={() => {
          setSelectedCategory(null);
          setIsBookCallOpen(true);
        }}
      />

      <BookCallDialog 
        isOpen={isBookCallOpen} 
        onClose={() => setIsBookCallOpen(false)}
      />
    </div>
  );
}

// Convert mock data simple names to exact premium vector icons / material symbols equivalents in Lucide React
function getCategoryIcon(iconName: string) {
  switch (iconName) {
    case "grass":
      return <Award className="w-7 h-7" />;
    case "rice_bowl":
      return <Layers className="w-7 h-7" />;
    case "eco":
      return <Award className="w-7 h-7 text-emerald-600" />;
    case "spa":
      return <Sparkles className="w-7 h-7 text-amber-500" />;
    case "oil_barrel":
      return <Layers className="w-7 h-7" />;
    case "nutrition":
      return <Globe className="w-7 h-7 text-orange-500" />;
    default:
      return <Layers className="w-7 h-7" />;
  }
}
