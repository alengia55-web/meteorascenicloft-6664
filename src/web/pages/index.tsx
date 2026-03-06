import { useState, useEffect, useRef } from "react";

const BOOKING_URL = "https://beds24.com/booking2.php?propid=112235";

/* ─── Intersection Observer Hook ─── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, isVisible };
}

/* ─── Icons ─── */
const WifiIcon = () => (
  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z"/></svg>
);
const MountainIcon = () => (
  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2 20l4.5-9 3 4 3.5-7 4 6 5-10M2 20h20"/></svg>
);
const SnowflakeIcon = () => (
  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 2v20m0-20l4 4m-4-4l-4 4m4 16l4-4m-4 4l-4-4M2 12h20m-20 0l4 4m-4-4l4-4m16 4l-4 4m4-4l-4-4"/></svg>
);
const BathIcon = () => (
  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13h18v4a4 4 0 01-4 4H7a4 4 0 01-4-4v-4zm2-2V6a3 3 0 013-3h1a2 2 0 012 2v0a2 2 0 002 2h0"/><path strokeLinecap="round" d="M7 21v1m10-1v1"/></svg>
);
const KitchenIcon = () => (
  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" /><path strokeLinecap="round" d="M3 9h18M9 3v6M7 13v2m4-2v2m4-2v2"/></svg>
);
const FireplaceIcon = () => (
  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 2c0 4-4 6-4 10a4 4 0 008 0c0-4-4-6-4-10zm0 14a2 2 0 01-2-2c0-1.5 2-3 2-3s2 1.5 2 3a2 2 0 01-2 2z"/><rect x="2" y="18" width="20" height="4" rx="1"/></svg>
);
const BalconyIcon = () => (
  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V11m14 10V11M3 11h18M12 11V3M8 7h8"/></svg>
);
const WashIcon = () => (
  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="2" width="18" height="20" rx="2"/><circle cx="12" cy="13" r="4"/><path strokeLinecap="round" d="M7 6h2m2 0h2"/></svg>
);
const MapPinIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0115 0z"/></svg>
);
const PhoneIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/></svg>
);
const MailIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/></svg>
);
const ChevronIcon = ({ open }: { open: boolean }) => (
  <svg className={`w-5 h-5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
);
const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/></svg>
);
const CloseIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
);
const StarIcon = () => (
  <svg className="w-4 h-4 fill-[var(--gold)]" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
);
const TrainIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="16" rx="2"/><path strokeLinecap="round" d="M4 11h16M12 3v8M8.5 21l1.5-2h4l1.5 2"/><circle cx="8" cy="15" r="1" fill="currentColor"/><circle cx="16" cy="15" r="1" fill="currentColor"/></svg>
);
const ClockIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path strokeLinecap="round" d="M12 7v5l3 3"/></svg>
);

/* ─── FAQ Accordion ─── */
function FAQItem({ icon, question, answer }: { icon: string; question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[var(--stone-light)]/20 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 py-5 px-2 text-left group"
        aria-expanded={open}
      >
        <span className="text-xl flex-shrink-0">{icon}</span>
        <span className="flex-1 font-medium text-[var(--stone-dark)] group-hover:text-[var(--gold-dark)] transition-colors">{question}</span>
        <ChevronIcon open={open} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-96 pb-5' : 'max-h-0'}`}>
        <p className="px-2 pl-12 text-[var(--stone-medium)] leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

/* ─── Masonry Gallery with Lightbox ─── */
const galleryImages = [
  { src: "/images/balcony-breakfast.jpg", alt: "Breakfast on the balcony with panoramic Meteora rock formations view" },
  { src: "/images/living-fireplace-balcony.jpg", alt: "Living room with stone fireplace, TV and balcony overlooking Kalabaka" },
  { src: "/images/couple-balcony.jpg", alt: "Couple enjoying coffee on the balcony with Meteora views" },
  { src: "/images/kitchen-full.jpg", alt: "Fully-equipped modern kitchen with island, built-in oven and fridge" },
  { src: "/images/window-meteora.jpg", alt: "Meteora rock formations framed through the balcony door" },
  { src: "/images/living-dining-wide.jpg", alt: "Open-plan living and dining area with fireplace and balcony access" },
  { src: "/images/fireplace-lit.jpg", alt: "Traditional stone fireplace lit with TV and authentic decor" },
  { src: "/images/master-bed-view.jpg", alt: "Master bedroom with wood-panel wall and mountain view through balcony" },
  { src: "/images/vanity-mirror.jpg", alt: "Modern bathroom vanity with LED backlit mirror" },
  { src: "/images/kitchen-marble.jpg", alt: "Kitchen with marble countertop island and built-in appliances" },
  { src: "/images/mountain-rooftops.jpg", alt: "Mountain panorama over Kalabaka red rooftops from the penthouse" },
  { src: "/images/fireplace-cozy.jpg", alt: "Cozy living room with lit stone fireplace, sofa and coffee table" },
  { src: "/images/coffee-station.jpg", alt: "Nespresso coffee capsules, mugs and amenities ready for guests" },
  { src: "/images/wine-fireplace.jpg", alt: "Local Meteoro wine and glass by the lit stone fireplace" },
  { src: "/images/balcony-breakfast-2.jpg", alt: "Balcony breakfast setup overlooking Kalabaka town and rocks" },
  { src: "/images/twin-bedroom.jpg", alt: "Twin bedroom with rustic wood-panel wall and pendant lights" },
  { src: "/images/bathroom-washer.jpg", alt: "Bathroom with walk-in shower, washing machine and LED mirror" },
  { src: "/images/living-dining-open.jpg", alt: "Spacious open-plan living area with sofa, dining table and zebra blinds" },
  { src: "/images/balcony-rocks.jpg", alt: "Panoramic Meteora rocks view from the balcony" },
  { src: "/images/klimt-painting.jpg", alt: "Klimt's 'The Kiss' painting decorating the apartment wall" },
  { src: "/images/kitchen-closeup.jpg", alt: "Kitchen close-up with marble counters, cooktop and extractor" },
  { src: "/images/living-room-kitchen.jpg", alt: "Spacious open-plan living room with kitchen and fireplace" },
  { src: "/images/master-bedroom.jpg", alt: "Master bedroom with wooden wardrobe and en-suite access" },
  { src: "/images/coffee-machine.jpg", alt: "Krups Nespresso coffee machine with complimentary capsules" },
  { src: "/images/bathroom-shower.jpg", alt: "Modern bathroom with glass shower enclosure" },
  { src: "/images/balcony-meteora.jpg", alt: "Balcony terrace dining area overlooking Meteora rock formations" },
  { src: "/images/bedroom-crib.jpg", alt: "Bedroom with double bed, baby crib and warm pendant lighting" },
  { src: "/images/living-room-wide.jpg", alt: "Wide view of living room with stone fireplace and comfortable sofas" },
  { src: "/images/fireplace-tv.jpg", alt: "Stone fireplace with flat-screen TV and traditional decor" },
  { src: "/images/rainfall-shower.jpg", alt: "Luxury rainfall shower with slate-grey tiles" },
];

function MasonryGallery() {
  const s = useInView(0.05);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    if (lightbox !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [lightbox]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((lightbox + 1) % galleryImages.length);
      if (e.key === "ArrowLeft") setLightbox((lightbox - 1 + galleryImages.length) % galleryImages.length);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightbox]);

  return (
    <section id="gallery" className="py-24 px-6 bg-[var(--warm-white)]">
      <div ref={s.ref} className={`max-w-7xl mx-auto ${s.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
        <p className="text-center text-sm tracking-[0.3em] uppercase text-[var(--gold)] mb-4">Gallery</p>
        <h2 className="text-center font-serif text-4xl md:text-5xl text-[var(--stone-dark)] mb-4">
          Experience the Penthouse
        </h2>
        <p className="text-center text-[var(--stone-medium)] mb-16 max-w-2xl mx-auto">
          Discover the beauty of our penthouse apartment and the stunning Meteora landscapes that surround it
        </p>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          {galleryImages.map((img, i) => (
            <button
              key={i}
              onClick={() => setLightbox(i)}
              className="w-full overflow-hidden rounded-lg group cursor-pointer mb-4 block break-inside-avoid"
              aria-label={`View: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 text-white/70 hover:text-white z-10 p-2" aria-label="Close lightbox"><CloseIcon /></button>
          <button onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + galleryImages.length) % galleryImages.length); }} className="absolute left-4 text-white/70 hover:text-white z-10 p-3" aria-label="Previous image">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <button onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % galleryImages.length); }} className="absolute right-4 text-white/70 hover:text-white z-10 p-3" aria-label="Next image">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg>
          </button>
          <img src={galleryImages[lightbox].src} alt={galleryImages[lightbox].alt} className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 text-sm">
            {lightbox + 1} / {galleryImages.length}
          </div>
        </div>
      )}
    </section>
  );
}

/* ─── Reviews ─── */
const reviews = [
  { name: "Nikolai", country: "Russia", text: "Great location, large comfortable apartment, very nice host." },
  { name: "Alan", country: "United States", text: "Very spacious apartment with plenty of room and furniture for 4 people to be comfortable. Clean and well equipped along with lots of nice touches for guests." },
  { name: "Janet", country: "United States", text: "Very nice apartment. Incredible host!!! Generous snacks provided. Amazing balcony with amazing views." },
  { name: "Vania", country: "Canada", text: "We had a wonderful stay in the penthouse and truly enjoyed every moment. The apartment was exactly as pictured: spacious, beautifully decorated." },
  { name: "Effie", country: "Canada", text: "Beautiful place! Amazing location! Spectacular view!!!" },
  { name: "Thomas", country: "United States", text: "Beautiful penthouse apartment with an amazing view of the monasteries and the valley. The host was incredibly friendly as well." },
];

/* ─── Main Page ─── */
export default function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const about = useInView();
  const amenities = useInView();
  const accommodation = useInView();
  const reviewsSec = useInView();
  const location = useInView();
  const faq = useInView();
  const contact = useInView();

  return (
    <div className="min-h-screen bg-[var(--cream)] overflow-x-hidden" style={{ fontFamily: "Outfit, sans-serif" }}>

      {/* ═══ NAVBAR ═══ */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[var(--warm-white)]/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <button onClick={() => scrollTo('hero')} className="flex flex-col items-start group">
            <span className={`font-serif text-2xl md:text-3xl font-semibold tracking-wide transition-colors duration-300 ${scrolled ? 'text-[var(--stone-dark)]' : 'text-white'}`}>Meteora View</span>
            <span className={`text-[10px] md:text-xs tracking-[0.3em] uppercase transition-colors duration-300 ${scrolled ? 'text-[var(--gold)]' : 'text-[var(--gold-light)]'}`}>Penthouse</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {["About", "Accommodation", "Gallery", "Location", "Contact"].map((item) => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())} className={`text-sm tracking-wider uppercase transition-all duration-300 hover:opacity-70 ${scrolled ? 'text-[var(--stone-dark)]' : 'text-white'}`}>{item}</button>
            ))}
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="bg-[var(--gold)] text-white px-6 py-2.5 text-sm tracking-wider uppercase rounded hover:bg-[var(--gold-dark)] transition-colors">Book Now</a>
          </div>

          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            <span className={scrolled ? 'text-[var(--stone-dark)]' : 'text-white'}>{mobileOpen ? <CloseIcon /> : <MenuIcon />}</span>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md shadow-lg animate-slide-down">
            <div className="px-6 py-4 flex flex-col gap-4">
              {["About", "Accommodation", "Gallery", "Location", "Contact"].map((item) => (
                <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="text-sm tracking-wider uppercase text-[var(--stone-dark)] text-left py-2">{item}</button>
              ))}
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="bg-[var(--gold)] text-white px-6 py-3 text-sm tracking-wider uppercase rounded text-center hover:bg-[var(--gold-dark)] transition-colors">Book Now</a>
            </div>
          </div>
        )}
      </nav>

      {/* ═══ HERO ═══ */}
      <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero-meteora.png" alt="Panoramic view of Meteora rock formations in Kalabaka, Greece at twilight" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="text-sm md:text-base tracking-[0.4em] uppercase text-[var(--gold-light)] mb-6 animate-fade-in-up">Kalabaka, Meteora</p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-8 animate-fade-in-up animation-delay-200" style={{ lineHeight: 1.1 }}>Your Gateway<br />to Meteora</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up animation-delay-400">Experience breathtaking panoramic views of the iconic rock formations from our luxurious penthouse apartment in the heart of Kalabaka.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-600">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="bg-[var(--gold)] text-white px-10 py-4 text-sm tracking-[0.2em] uppercase rounded hover:bg-[var(--gold-dark)] transition-all duration-300 hover:shadow-lg">Book Your Stay</a>
            <button onClick={() => scrollTo('accommodation')} className="border-2 border-white/60 text-white px-10 py-4 text-sm tracking-[0.2em] uppercase rounded hover:bg-white/10 transition-all duration-300">Explore the Penthouse</button>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>
        </div>
      </section>

      {/* ═══ ABOUT ═══ */}
      <section id="about" className="py-24 px-6">
        <div ref={about.ref} className={`max-w-6xl mx-auto ${about.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <p className="text-center text-sm tracking-[0.3em] uppercase text-[var(--gold)] mb-4">Welcome</p>
          <h2 className="text-center font-serif text-4xl md:text-5xl text-[var(--stone-dark)] mb-6">Where Comfort Meets Wonder</h2>
          <p className="text-center text-[var(--stone-medium)] max-w-3xl mx-auto mb-16 text-lg leading-relaxed">
            Perched atop a building in the heart of Kalabaka, our spacious penthouse apartment offers unmatched views of the magnificent Meteora rock formations. With two bedrooms, two bathrooms, a cozy stone fireplace, and a fully-equipped kitchen, this is your home away from home in one of Greece's most breathtaking landscapes.
          </p>

          <div className="flex justify-center mb-16">
            <div className="bg-white rounded-2xl shadow-lg px-10 py-8 text-center">
              <div className="flex items-center justify-center gap-1 mb-3">{[...Array(5)].map((_, i) => <StarIcon key={i} />)}</div>
              <div className="text-5xl font-serif font-bold text-[var(--gold)] mb-2">9.7</div>
              <div className="text-sm font-semibold text-[var(--stone-dark)] uppercase tracking-wider">Exceptional</div>
              <div className="text-xs text-[var(--stone-medium)] mt-1">127 Reviews on Booking.com</div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { label: "Staff", score: "9.8" },
              { label: "Cleanliness", score: "9.8" },
              { label: "Location", score: "9.9" },
              { label: "Value", score: "9.8" },
            ].map((cat) => (
              <div key={cat.label} className="text-center">
                <div className="text-2xl font-serif font-bold text-[var(--stone-dark)]">{cat.score}</div>
                <div className="text-sm text-[var(--stone-medium)] mt-1">{cat.label}</div>
                <div className="mt-2 h-1.5 bg-[var(--stone-light)]/20 rounded-full overflow-hidden">
                  <div className="h-full bg-[var(--gold)] rounded-full" style={{ width: `${parseFloat(cat.score) * 10}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ AMENITIES ═══ */}
      <section className="py-24 px-6 bg-[var(--stone-dark)]">
        <div ref={amenities.ref} className={`max-w-7xl mx-auto ${amenities.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <p className="text-center text-sm tracking-[0.3em] uppercase text-[var(--gold-light)] mb-4">Amenities</p>
          <h2 className="text-center font-serif text-4xl md:text-5xl text-white mb-16">Everything You Need</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <WifiIcon />, name: "Free WiFi", desc: "High-speed internet rated 10/10 by guests" },
              { icon: <MountainIcon />, name: "Meteora Views", desc: "Spectacular panoramic mountain views" },
              { icon: <SnowflakeIcon />, name: "Air Conditioning", desc: "Climate control in all rooms" },
              { icon: <BathIcon />, name: "Two Bathrooms", desc: "Elegant en-suite facilities with shower" },
              { icon: <KitchenIcon />, name: "Full Kitchen", desc: "Fully-equipped modern kitchen" },
              { icon: <FireplaceIcon />, name: "Stone Fireplace", desc: "Traditional stone fireplace in living room" },
              { icon: <BalconyIcon />, name: "Balcony & Terrace", desc: "Garden and mountain view balconies" },
              { icon: <WashIcon />, name: "Washing Machine", desc: "In-unit laundry facilities" },
            ].map((a, i) => (
              <div key={i} className="bg-[var(--stone-medium)]/30 border border-white/10 rounded-xl p-6 hover:bg-[var(--stone-medium)]/50 transition-all duration-300 group">
                <div className="text-[var(--gold)] mb-4 group-hover:scale-110 transition-transform duration-300">{a.icon}</div>
                <h3 className="text-white font-medium text-lg mb-2">{a.name}</h3>
                <p className="text-white/60 text-sm">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ACCOMMODATION ═══ */}
      <section id="accommodation" className="py-24 px-6">
        <div ref={accommodation.ref} className={`max-w-7xl mx-auto ${accommodation.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <p className="text-center text-sm tracking-[0.3em] uppercase text-[var(--gold)] mb-4">Accommodation</p>
          <h2 className="text-center font-serif text-4xl md:text-5xl text-[var(--stone-dark)] mb-16">The Penthouse</h2>

          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            <div className="rounded-2xl overflow-hidden">
              <img src="/images/living-dining-wide.jpg" alt="Penthouse open-plan living area with fireplace, sofa and dining table" className="w-full h-full object-cover min-h-[400px]" loading="lazy" />
            </div>

            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-6 flex-wrap">
                  <span className="bg-[var(--gold)]/10 text-[var(--gold-dark)] px-4 py-1.5 rounded-full text-sm font-medium">Up to 5 Guests</span>
                  <span className="bg-[var(--stone-light)]/10 text-[var(--stone-medium)] px-4 py-1.5 rounded-full text-sm font-medium">1076 ft² / 100 m²</span>
                </div>
                <h3 className="font-serif text-3xl text-[var(--stone-dark)] mb-4">Meteora View Penthouse</h3>
                <p className="text-[var(--stone-medium)] leading-relaxed mb-8">
                  A spacious and elegantly appointed penthouse apartment featuring two bedrooms, two bathrooms, and a generous living area with a traditional stone fireplace. Wake up to breathtaking Meteora vistas, enjoy breakfast on the balcony overlooking the central square, and feel at home with a fully-equipped modern kitchen.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    "Bedroom 1: Full Bed",
                    "Bedroom 2: 2 Twin Beds",
                    "Living Room: Sofa Bed",
                    "Traditional Stone Fireplace",
                    "Fully-equipped Kitchen",
                    "Panoramic Balcony",
                    "Sun Terrace",
                    "2 Bathrooms with Shower",
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-[var(--stone-medium)]">
                      <svg className="w-4 h-4 text-[var(--gold)] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="block text-center bg-[var(--gold)] text-white px-8 py-4 text-sm tracking-[0.15em] uppercase rounded-lg hover:bg-[var(--gold-dark)] transition-colors">Check Availability</a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ MASONRY GALLERY ═══ */}
      <MasonryGallery />

      {/* ═══ REVIEWS ═══ */}
      <section className="py-24 px-6 bg-[var(--cream)]">
        <div ref={reviewsSec.ref} className={`max-w-7xl mx-auto ${reviewsSec.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <p className="text-center text-sm tracking-[0.3em] uppercase text-[var(--gold)] mb-4">Guest Reviews</p>
          <h2 className="text-center font-serif text-4xl md:text-5xl text-[var(--stone-dark)] mb-16">What Our Guests Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-1 mb-4">{[...Array(5)].map((_, j) => <StarIcon key={j} />)}</div>
                <p className="text-[var(--stone-medium)] italic mb-6 leading-relaxed">"{r.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[var(--stone-dark)] flex items-center justify-center text-white font-medium text-sm">{r.name[0]}</div>
                  <div>
                    <p className="font-medium text-[var(--stone-dark)]">{r.name}</p>
                    <p className="text-xs text-[var(--stone-light)]">{r.country}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ LOCATION ═══ */}
      <section id="location" className="py-24 px-6 bg-[var(--warm-white)]">
        <div ref={location.ref} className={`max-w-6xl mx-auto ${location.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <p className="text-center text-sm tracking-[0.3em] uppercase text-[var(--gold)] mb-4">Location</p>
          <h2 className="text-center font-serif text-4xl md:text-5xl text-[var(--stone-dark)] mb-6">Perfectly Positioned</h2>
          <p className="text-center text-[var(--stone-medium)] mb-16 max-w-2xl mx-auto">Τρικάλων 30, Καλαμπάκα 422 00, Thessaly, Greece</p>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-lg h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1539.2!2d21.6257211!3d39.7053388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13590fce67368481%3A0x7fa8844fc69e466b!2zVHJpa2Fsb24gMzAsIEthbGFtcGFrYSA0MjIgMDAsIEdyZWVjZQ!5e0!3m2!1sen!2sgr!4v1709000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Meteora View Penthouse location — Τρικάλων 30, Καλαμπάκα"
              />
            </div>

            <div className="space-y-6">
              {[
                { icon: <TrainIcon />, title: "Kalambaka Train Station", desc: "1,050 ft (5 min walk)" },
                { icon: <MountainIcon />, title: "Meteora Monasteries", desc: "4.3 mi (10 min drive)" },
                { icon: <MapPinIcon />, title: "Town Center & Central Square", desc: "Next to the central square (3 min walk)" },
                {
                  icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"/></svg>,
                  title: "Ioannina Airport",
                  desc: "63 mi (1.5 hr drive)"
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-6 p-5 bg-white rounded-xl shadow-sm">
                  <div className="p-3 rounded-xl bg-[var(--gold)]/10 text-[var(--gold-dark)]">{item.icon}</div>
                  <div>
                    <h3 className="font-medium text-[var(--stone-dark)] mb-1">{item.title}</h3>
                    <p className="text-sm text-[var(--stone-medium)]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="py-24 px-6">
        <div ref={faq.ref} className={`max-w-3xl mx-auto ${faq.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <p className="text-center text-sm tracking-[0.3em] uppercase text-[var(--gold)] mb-4">Have Questions?</p>
          <h2 className="text-center font-serif text-4xl md:text-5xl text-[var(--stone-dark)] mb-6">Frequently Asked Questions</h2>
          <p className="text-center text-[var(--stone-medium)] mb-16">Find answers to common questions about your stay at Meteora View Penthouse.</p>
          <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">
            <FAQItem icon="🕐" question="What are the check-in and check-out times?" answer="Check-in starts at 15:00 (3:00 PM) and is available until midnight. You need to let the property know what time you'll be arriving in advance. Check-out is until 11:00 (11:00 AM)." />
            <FAQItem icon="⛪" question="How far is the penthouse from the Meteora monasteries?" answer="The Meteora monasteries are approximately 4.3 miles (7 km) from our penthouse, about a 10-minute drive. Agios Nikolaos Anapafsas is 2.1 miles away and Roussanou Monastery is 3.1 miles away." />
            <FAQItem icon="📶" question="Is WiFi available throughout the property?" answer="Yes, complimentary high-speed WiFi is available throughout the apartment, rated a perfect 10 by our guests. The connection is fast and reliable, suitable for streaming, video calls, and remote work." />
            <FAQItem icon="👨‍👩‍👧‍👦" question="Is the penthouse suitable for families?" answer="Absolutely! Children of all ages are welcome. The penthouse features two bedrooms, a sofa bed in the living room, and can accommodate up to 5 guests. A baby crib is also available subject to availability. Children 18 and above are charged as adults." />
            <FAQItem icon="🌤️" question="When is the best time to visit Meteora?" answer="Meteora is beautiful year-round, but the best times to visit are spring (April-May) and autumn (September-October) when the weather is mild and the crowds are smaller. Summer offers longer daylight hours but can be hot. Winter provides a unique experience with fewer tourists." />
            <FAQItem icon="🍽️" question="Are there restaurants and attractions nearby?" answer="Absolutely! Kalabaka's central square is right next to the penthouse, where you'll find numerous traditional Greek tavernas, cafes, and shops. All local stores, restaurants, and bars are just 3 to 5 minutes away." />
            <FAQItem icon="✈️" question="How do I get to the penthouse?" answer="The penthouse is very easy to reach, located in the centre of Kalabaka next to the central square. The train, bus, and taxi station are a five-minute walk away. Ioannina Airport is 63 miles away. Kalambaka train station has connections from Athens and Thessaloniki." />
            <FAQItem icon="🚭" question="What is the smoking and pet policy?" answer="Smoking is not allowed inside the penthouse. Pets are not allowed at the property. Parties and events are also not permitted." />
          </div>
        </div>
      </section>

      {/* ═══ CONTACT ═══ */}
      <section id="contact" className="py-24 px-6 bg-[var(--stone-dark)]">
        <div ref={contact.ref} className={`max-w-4xl mx-auto text-center ${contact.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <p className="text-sm tracking-[0.3em] uppercase text-[var(--gold-light)] mb-4">Contact Us</p>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Ready for Your Meteora Adventure?</h2>
          <p className="text-white/70 max-w-2xl mx-auto mb-12 text-lg leading-relaxed">Experience the magic of Meteora from the comfort of our luxurious penthouse. We're here to help you plan your perfect stay.</p>

          <div className="grid sm:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/5 border border-white/10 rounded-xl p-8">
              <div className="inline-flex p-3 rounded-xl bg-[var(--gold)]/20 text-[var(--gold)] mb-4"><PhoneIcon /></div>
              <h3 className="text-white font-medium text-lg mb-2">Phone</h3>
              <a href="tel:+306976131597" className="text-white/70 hover:text-[var(--gold)] transition-colors">+30 697 613 1597</a>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-8">
              <div className="inline-flex p-3 rounded-xl bg-[var(--gold)]/20 text-[var(--gold)] mb-4"><MailIcon /></div>
              <h3 className="text-white font-medium text-lg mb-2">Email</h3>
              <a href="mailto:info@meteoraviewpenthouse.gr" className="text-white/70 hover:text-[var(--gold)] transition-colors">info@meteoraviewpenthouse.gr</a>
            </div>
          </div>

          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="inline-block bg-[var(--gold)] text-white px-12 py-4 text-sm tracking-[0.2em] uppercase rounded-lg hover:bg-[var(--gold-dark)] transition-colors mb-8">Book Direct — Best Price</a>

          <div className="flex flex-col items-center gap-4">
            <p className="text-white/50 text-sm">Hosted by Τέτσιος Ευάγγελος</p>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <ClockIcon />
              <span>Languages: Greek, English</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="bg-[#1a2a36] py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <button onClick={() => scrollTo('hero')} className="flex flex-col items-start mb-4">
                <span className="font-serif text-2xl font-semibold text-white">Meteora View</span>
                <span className="text-[10px] tracking-[0.3em] uppercase text-[var(--gold)]">Penthouse</span>
              </button>
              <p className="text-white/50 text-sm leading-relaxed">A luxury penthouse apartment located in the heart of Kalabaka, at the foot of the majestic Meteora rock formations in Thessaly, central Greece.</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">Quick Links</h4>
              <div className="space-y-3">
                {["About", "Accommodation", "Gallery", "Location", "Contact"].map((item) => (
                  <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="block text-white/50 text-sm hover:text-[var(--gold)] transition-colors">{item}</button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">Address</h4>
              <div className="text-white/50 text-sm space-y-2">
                <p>Τρικάλων 30</p>
                <p>Καλαμπάκα, 422 00</p>
                <p>Thessaly, Greece</p>
                <p className="mt-4">License: 00001410008</p>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-white/30 text-sm">© {new Date().getFullYear()} Meteora View Penthouse. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
