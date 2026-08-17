'use client';

import React, { useEffect, useState } from 'react';

interface Service {
  icon: string;
  title: string;
  description: string;
  items: string[];
}

interface GalleryItem {
  image: string;
  title: string;
}

const SERVICES: Service[] = [
  {
    icon: '🖨️',
    title: 'Digital Printing',
    description:
      'High-quality digital printing for personal, business and promotional needs.',
    items: ['Flyers', 'Brochures', 'Leaflets', 'Documents'],
  },
  {
    icon: '🎨',
    title: 'Graphic Design',
    description:
      'Creative designs that help your business look professional and memorable.',
    items: ['Logo Design', 'Posters', 'Social Media', 'Business Designs'],
  },
  {
    icon: '📋',
    title: 'Business Printing',
    description:
      'Professional printed materials to give your business the right first impression.',
    items: ['Business Cards', 'Letterheads', 'Invoices', 'Certificates'],
  },
  {
    icon: '📢',
    title: 'Advertising',
    description:
      'Powerful advertising materials designed to make your brand stand out.',
    items: ['Banners', 'Posters', 'Sign Boards', 'Promotional Ads'],
  },
  {
    icon: '🏷️',
    title: 'Stickers & Labels',
    description:
      'Custom stickers and labels for products, packaging, events and businesses.',
    items: ['Product Labels', 'Vinyl Stickers', 'Bottle Labels', 'Custom Stickers'],
  },
  {
    icon: '👕',
    title: 'Custom Printing',
    description:
      'Personalized printing solutions for events, businesses and special occasions.',
    items: ['T-Shirts', 'Invitations', 'Event Prints', 'Custom Orders'],
  },
];

const GALLERY: GalleryItem[] = [
  {
    image: '/assests/images/img1.jpg',
    title: 'Creative Printing',
  },
  {
    image: '/assests/images/img2.jpg',
    title: 'Business Printing',
  },
  {
    image: '/assests/images/img3.jpg',
    title: 'Advertising Materials',
  },
  {
    image: '/assests/images/img4.jpg',
    title: 'Custom Designs',
  },
  {
    image: '/assests/images/img5.jpg',
    title: 'Professional Printing',
  },
  {
    image: '/assests/images/img6.jpg',
    title: 'Promotional Printing',
  },
];

const HERO_IMAGES = [
  '/assests/images/img1.jpg',
  '/assests/images/img2.jpg',
  '/assests/images/img3.jpg',
  '/assests/images/img4.jpg',
];

export default function BrightAdsLankaPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentHero, setCurrentHero] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    });

    setMenuOpen(false);
  };

  const whatsapp = (message: string) => {
    return `https://wa.me/94767910583?text=${encodeURIComponent(message)}`;
  };

  const openGallery = (index: number) => {
    setGalleryIndex(index);
    setGalleryOpen(true);
  };

  const nextGallery = () => {
    setGalleryIndex((prev) => (prev + 1) % GALLERY.length);
  };

  const previousGallery = () => {
    setGalleryIndex(
      (prev) => (prev - 1 + GALLERY.length) % GALLERY.length
    );
  };

  return (
    <main
      className="min-h-screen bg-[#111111] text-white"
      style={{
        fontFamily: 'Inter, Arial, sans-serif',
      }}
    >
      {/* ================= NAVBAR ================= */}

      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#111111]/95 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          {/* LOGO */}

          <button
            onClick={() => scrollTo('home')}
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ff6a00] text-xl font-black text-black">
              BA
            </div>

            <div className="text-left">
              <div className="text-lg font-black tracking-tight">
                BRIGHT ADS
              </div>

              <div className="text-[10px] font-semibold tracking-[0.25em] text-[#ff6a00]">
                LANKA
              </div>
            </div>
          </button>

          {/* DESKTOP NAV */}

          <nav className="hidden items-center gap-8 md:flex">
            {['home', 'services', 'about', 'gallery', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="text-sm font-medium capitalize text-white/70 transition hover:text-[#ff6a00]"
              >
                {item}
              </button>
            ))}
          </nav>

          {/* DESKTOP CTA */}

          <div className="hidden md:block">
            <a
              href={whatsapp(
                'Hi Bright Ads Lanka! I would like to get a quotation.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#ff6a00] px-5 py-3 text-sm font-bold text-black transition hover:scale-105 hover:bg-[#ff7b1a]"
            >
              Get a Quote
            </a>
          </div>

          {/* MOBILE MENU */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-white/10 p-2 md:hidden"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#111111] px-5 py-5 md:hidden">
            <div className="flex flex-col gap-2">
              {['home', 'services', 'about', 'gallery', 'contact'].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollTo(item)}
                    className="rounded-lg px-4 py-3 text-left text-sm capitalize text-white/80 hover:bg-white/5 hover:text-[#ff6a00]"
                  >
                    {item}
                  </button>
                )
              )}

              <a
                href={whatsapp(
                  'Hi Bright Ads Lanka! I would like to get a quotation.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 rounded-xl bg-[#ff6a00] px-4 py-3 text-center font-bold text-black"
              >
                Get a Quote
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ================= HERO ================= */}

      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden"
      >
        {/* HERO IMAGE */}

        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
          style={{
            backgroundImage: `url(${HERO_IMAGES[currentHero]})`,
          }}
        />

        {/* DARK OVERLAY */}

        <div className="absolute inset-0 bg-black/75" />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

        {/* HERO CONTENT */}

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-24 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ff6a00]/30 bg-[#ff6a00]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff8a3d]">
              <span className="h-2 w-2 rounded-full bg-[#ff6a00]" />
              Printing & Advertising Solutions
            </div>

            <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-8xl">
              MAKE YOUR
              <br />
              <span className="text-[#ff6a00]">BRAND</span>
              <br />
              STAND OUT.
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
              Bright Ads Lanka provides professional printing, graphic design
              and advertising solutions for businesses, events and individuals
              in Sri Lanka.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsapp(
                  'Hi Bright Ads Lanka! I would like to get a quotation for a printing job.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#ff6a00] px-7 py-4 text-center font-bold text-black transition hover:scale-105 hover:bg-[#ff7b1a]"
              >
                WhatsApp Us →
              </a>

              <button
                onClick={() => scrollTo('services')}
                className="rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-[#ff6a00] hover:text-[#ff6a00]"
              >
                Explore Services
              </button>
            </div>

            {/* HERO INFO */}

            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-6">
              <div>
                <div className="text-xl font-black">Quality</div>
                <div className="text-xs text-white/50">Printing</div>
              </div>

              <div>
                <div className="text-xl font-black">Fast</div>
                <div className="text-xs text-white/50">Service</div>
              </div>

              <div>
                <div className="text-xl font-black">Creative</div>
                <div className="text-xs text-white/50">Designs</div>
              </div>

              <div>
                <div className="text-xl font-black">Sigiriya</div>
                <div className="text-xs text-white/50">Sri Lanka</div>
              </div>
            </div>
          </div>
        </div>

        {/* SLIDER DOTS */}

        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {HERO_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentHero(index)}
              className={`h-1.5 rounded-full transition-all ${
                currentHero === index
                  ? 'w-8 bg-[#ff6a00]'
                  : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>
      </section>

      {/* ================= SERVICES ================= */}

      <section id="services" className="bg-[#f5f5f3] py-24 text-[#111111]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-14 max-w-2xl">
            <div className="mb-3 text-xs font-black uppercase tracking-[0.25em] text-[#ff6a00]">
              What We Do
            </div>

            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
              PRINT. DESIGN.
              <br />
              <span className="text-[#ff6a00]">DELIVER.</span>
            </h2>

            <p className="mt-5 leading-7 text-black/60">
              From business cards to large-format advertising, we help turn
              your ideas into professional printed materials.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <article
                key={service.title}
                className="group rounded-3xl border border-black/5 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#111111] text-2xl transition group-hover:bg-[#ff6a00]">
                  {service.icon}
                </div>

                <div className="mb-2 text-xs font-bold text-black/30">
                  0{index + 1}
                </div>

                <h3 className="text-xl font-black">{service.title}</h3>

                <p className="mt-3 text-sm leading-6 text-black/55">
                  {service.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {service.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[#f1f1ef] px-3 py-1.5 text-xs font-semibold text-black/60"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}

      <section id="about" className="bg-[#111111] py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <div className="relative min-h-[450px] overflow-hidden rounded-[2rem]">
            <img
              src="/assests/images/img5.jpg"
              alt="Bright Ads Lanka printing work"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7">
              <div className="text-4xl font-black text-white">
                BRIGHT<span className="text-[#ff6a00]">.</span>
              </div>
              <div className="text-xs font-bold uppercase tracking-[0.25em] text-white/60">
                Ads Lanka
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-3 text-xs font-black uppercase tracking-[0.25em] text-[#ff6a00]">
              About Us
            </div>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              YOUR IDEA.
              <br />
              OUR PRINT.
            </h2>

            <p className="mt-7 leading-7 text-white/60">
              Bright Ads Lanka (Pvt) Ltd is a printing and advertising service
              based in Sri Lanka. We provide practical and creative printing
              solutions for businesses, brands, events and individuals.
            </p>

            <p className="mt-4 leading-7 text-white/60">
              Whether you need a simple business card or a complete advertising
              campaign, our goal is to deliver professional results with
              reliable service.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-2xl font-black text-[#ff6a00]">
                  Quality
                </div>
                <div className="mt-1 text-xs text-white/40">
                  Professional results
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-2xl font-black text-[#ff6a00]">
                  Creative
                </div>
                <div className="mt-1 text-xs text-white/40">
                  Custom solutions
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY US ================= */}

      <section className="bg-[#ff6a00] py-20 text-black">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <div className="text-5xl font-black">01</div>
              <h3 className="mt-3 text-xl font-black">Quality</h3>
              <p className="mt-2 text-sm text-black/60">
                Professional printing with attention to detail.
              </p>
            </div>

            <div>
              <div className="text-5xl font-black">02</div>
              <h3 className="mt-3 text-xl font-black">Affordable</h3>
              <p className="mt-2 text-sm text-black/60">
                Solutions that fit your budget.
              </p>
            </div>

            <div>
              <div className="text-5xl font-black">03</div>
              <h3 className="mt-3 text-xl font-black">Fast</h3>
              <p className="mt-2 text-sm text-black/60">
                We value your time and deadlines.
              </p>
            </div>

            <div>
              <div className="text-5xl font-black">04</div>
              <h3 className="mt-3 text-xl font-black">Custom</h3>
              <p className="mt-2 text-sm text-black/60">
                Printing tailored to your requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= GALLERY ================= */}

      <section id="gallery" className="bg-[#f5f5f3] py-24 text-[#111111]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 text-center">
            <div className="text-xs font-black uppercase tracking-[0.25em] text-[#ff6a00]">
              Our Work
            </div>

            <h2 className="mt-3 text-4xl font-black sm:text-5xl">
              PRINTED TO PERFECTION.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm text-black/50">
              A selection of creative work and printing projects.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {GALLERY.map((item, index) => (
              <button
                key={item.title}
                onClick={() => openGallery(index)}
                className={`group relative overflow-hidden rounded-3xl ${
                  index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <div
                  className={`${
                    index === 0
                      ? 'aspect-square md:h-full'
                      : 'aspect-square'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-5 opacity-0 transition group-hover:opacity-100">
                  <span className="font-bold text-white">
                    {item.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}

      <section id="contact" className="bg-[#111111] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] bg-[#1c1c1c]">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 sm:p-12 lg:p-16">
                <div className="mb-3 text-xs font-black uppercase tracking-[0.25em] text-[#ff6a00]">
                  Let's Work Together
                </div>

                <h2 className="text-4xl font-black leading-tight sm:text-5xl">
                  HAVE A
                  <br />
                  PROJECT?
                </h2>

                <p className="mt-6 max-w-md leading-7 text-white/50">
                  Tell us what you need and we'll help you find the right
                  printing or advertising solution.
                </p>

                <a
                  href={whatsapp(
                    'Hi Bright Ads Lanka! I have a printing project. Can I get a quotation?'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex rounded-full bg-[#ff6a00] px-7 py-4 font-bold text-black transition hover:scale-105"
                >
                  Chat on WhatsApp →
                </a>
              </div>

              <div className="border-t border-white/10 p-8 sm:p-12 lg:border-l lg:border-t-0 lg:p-16">
                <div className="space-y-7">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-white/30">
                      Phone
                    </div>

                    <a
                      href="tel:+94767910583"
                      className="mt-2 block text-xl font-bold hover:text-[#ff6a00]"
                    >
                      076 791 0583
                    </a>
                  </div>

                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-white/30">
                      Email
                    </div>

                    <a
                      href="mailto:brightads07@gmail.com"
                      className="mt-2 block text-xl font-bold hover:text-[#ff6a00]"
                    >
                      brightads07@gmail.com
                    </a>
                  </div>

                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-white/30">
                      Location
                    </div>

                    <p className="mt-2 text-xl font-bold">
                      Sigiriya, Sri Lanka
                    </p>

                    <p className="text-white/40">Gampaha, Sri Lanka</p>
                  </div>

                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-white/30">
                      Opening
                    </div>

                    <p className="mt-2 text-xl font-bold text-[#ff6a00]">
                      Always Open
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}

      <section className="relative overflow-hidden bg-[#ff6a00] py-20 text-center text-black">
        <div className="relative z-10 mx-auto max-w-3xl px-5">
          <div className="text-sm font-black uppercase tracking-[0.3em]">
            Bright Ads Lanka
          </div>

          <h2 className="mt-4 text-4xl font-black sm:text-6xl">
            LET'S MAKE
            <br />
            SOMETHING BRIGHT.
          </h2>

          <a
            href={whatsapp(
              'Hi Bright Ads Lanka! I would like to discuss a printing project.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full bg-black px-8 py-4 font-bold text-white transition hover:scale-105"
          >
            Start Your Project →
          </a>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="bg-[#080808] py-12">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="text-xl font-black">
                BRIGHT ADS<span className="text-[#ff6a00]">.</span>
              </div>

              <div className="mt-1 text-xs font-semibold tracking-[0.25em] text-white/30">
                LANKA (PVT) LTD
              </div>
            </div>

            <div className="flex flex-wrap gap-5 text-sm text-white/40">
              <button
                onClick={() => scrollTo('services')}
                className="hover:text-[#ff6a00]"
              >
                Services
              </button>

              <button
                onClick={() => scrollTo('about')}
                className="hover:text-[#ff6a00]"
              >
                About
              </button>

              <button
                onClick={() => scrollTo('gallery')}
                className="hover:text-[#ff6a00]"
              >
                Gallery
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="hover:text-[#ff6a00]"
              >
                Contact
              </button>
            </div>

            <a
              href="https://www.facebook.com/share/1DjtyhMfD4/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-white hover:text-[#ff6a00]"
            >
              Facebook →
            </a>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-xs text-white/25">
            © 2026 Bright Ads Lanka (Pvt) Ltd. All rights reserved.
          </div>
        </div>
      </footer>

      {/* ================= FLOATING WHATSAPP ================= */}

      <a
        href={whatsapp(
          'Hi Bright Ads Lanka! I would like to get a quotation.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-xl shadow-2xl transition hover:scale-110"
        aria-label="WhatsApp"
      >
        💬
      </a>

      {/* ================= GALLERY LIGHTBOX ================= */}

      {galleryOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-5"
          onClick={() => setGalleryOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setGalleryOpen(false)}
              className="absolute -top-12 right-0 text-3xl text-white"
            >
              ×
            </button>

            <img
              src={GALLERY[galleryIndex].image}
              alt={GALLERY[galleryIndex].title}
              className="mx-auto max-h-[80vh] w-auto max-w-full rounded-2xl object-contain"
            />

            <div className="mt-4 text-center text-white">
              <div className="font-bold">
                {GALLERY[galleryIndex].title}
              </div>

              <div className="mt-1 text-sm text-white/40">
                {galleryIndex + 1} / {GALLERY.length}
              </div>
            </div>

            <button
              onClick={previousGallery}
              className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20 sm:left-5"
            >
              ‹
            </button>

            <button
              onClick={nextGallery}
              className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20 sm:right-5"
            >
              ›
            </button>
          </div>
        </div>
      )}

      {/* ================= GLOBAL STYLE ================= */}

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #111111;
        }
      `}</style>
    </main>
  );
}