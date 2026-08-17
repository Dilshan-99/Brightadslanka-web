
'use client';

import React, { useEffect, useRef, useState } from 'react';

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

interface Service {
  id: string;
  badge: string;
  image: string;
  images?: string[];
  alt: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  whatsappMsg: string;
  span?: string;
}

interface GalleryImage {
  src: string;
  alt: string;
  aspect: 'square' | 'portrait' | 'landscape';
}

interface Testimonial {
  name: string;
  location: string;
  text: string;
  initial: string;
  color: string;
}

interface FAQ {
  question: string;
  answer: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// IMAGES
// ─────────────────────────────────────────────────────────────────────────────

const HERO_IMAGES = [
  '/assests/images/img1.jfif',
  '/assests/images/img13.jpg',
  '/assests/images/img19.jfif',
];

const FB = {
  banner1: '/assests/images/wt8.jfif',
  banner2: '/assests/images/img3.jpg',
  banner3: '/assests/images/img4.jpg',
  banner4: '/assests/images/img5.jpg',
  banner5: '/assests/images/img6.jpg',
  banner6: '/assests/images/img7.jpg',
  banner7: '/assests/images/img8.jfif',
  banner8: '/assests/images/wt15.jfif',
  banner9: '/assests/images/wt13.jfif',
  banner10: '/assests/images/img12.jpg',
  banner11: '/assests/images/img13.jpg',
  banner12: '/assests/images/img15.PNG',
  banner13: '/assests/images/img16.PNG',
  banner14: '/assests/images/img17.PNG',
  banner15: '/assests/images/img1.jfif',
  banner16: '/assests/images/img20.jfif',
  banner17: '/assests/images/wt14.jfif',
  banner18: '/assests/images/wt1.jpeg',
  banner19: '/assests/images/wt2.jpeg',
  banner20: '/assests/images/wt3.jpeg',
  banner21: '/assests/images/wt4.jpeg',
  banner22: '/assests/images/wt5.jpeg',
  banner23: '/assests/images/wt6.jpeg',
  banner24: '/assests/images/wt7.jpeg',
  banner25: '/assests/images/wt.jfif',
  banner26: '/assests/images/wt8.jfif',
  banner27: '/assests/images/wt9.jfif',
  banner28: '/assests/images/wt10.jfif',
  banner29: '/assests/images/wt11.jfif',
  banner30: '/assests/images/wt12.jfif',
 

};

// ─────────────────────────────────────────────────────────────────────────────
// SERVICES
// ─────────────────────────────────────────────────────────────────────────────

const SERVICES: Service[] = [
  

  {
    id: 'stickers',
    badge: 'Stickers',
    image: FB.banner14,
    alt: 'Bright Ads custom sticker printing',
    title: 'Stickers & Labels',
    subtitle: 'Matte · Gloss · Transparent',
    description:
      'Custom stickers and labels for branding, packaging and promotions with sharp vibrant printing.',
    features: [
      'Die-Cut',
      'Waterproof',
      'Roll Labels',
      'Transparent',
      'Bulk Orders',
      'Quick Print',
    ],
    whatsappMsg:
      "Hi! I'd like to order Stickers and Labels from Bright Ads.",
  },

  {
    id: 'boxes',
    badge: 'Packaging',
    image: FB.banner13,
    images: [
      FB.banner18,
      FB.banner19,
      FB.banner20,
      FB.banner21,
      FB.banner22,
      FB.banner23,
      FB.banner24,
      FB.banner25,
    ],
    alt: 'Bright Ads packaging and box printing',
    title: 'Boxes & Packages',
    subtitle: 'Custom Packaging',
    description:
      'Premium custom packaging solutions designed to make your products look professional.',
    features: [
      'Custom Size',
      'Premium Print',
      'Branding',
      'Strong Material',
      'Bulk Orders',
      'Custom Design',
    ],
    whatsappMsg:
      "Hi! I'd like to order Boxes and Packages from Bright Ads.",
  },

  {
    id: 'posters',
    badge: 'Posters',
    image: FB.banner16,
    alt: 'Bright Ads poster printing',
    title: 'Poster Printing',
    subtitle: 'A4 · A3 · A2 · Custom',
    description:
      'Eye-catching posters with high-resolution printing for promotions, events and businesses.',
    features: [
      'Full Color',
      'High Resolution',
      'Gloss & Matte',
      'Custom Sizes',
      'Bulk Pricing',
      'Fast Delivery',
    ],
    whatsappMsg:
      "Hi! I'd like to order Posters from Bright Ads.",
    
  },

  {
    id: 'envelopes',
    badge: 'Envelopes',
    image: FB.banner26,
    alt: 'Bright Ads envelope printing',
    title: 'Envelope Printing',
    subtitle: 'Branded · Professional',
    description:
      'Professional branded envelopes perfect for businesses, offices and corporate communication.',
    features: [
      'Custom Print',
      'Company Logo',
      'Premium Paper',
      'Bulk Orders',
      'Sharp Print',
      'Fast Service',
    ],
    whatsappMsg:
      "Hi! I'd like to order Envelope Printing from Bright Ads.",
  },

  {
    id: 'calendars',
    badge: 'Calendars',
    image: FB.banner4,
    alt: 'Bright Ads calendar printing',
    title: 'Calendar Printing',
    subtitle: 'Desk · Wall · Custom',
    description:
      'Beautiful custom calendars for businesses, promotions, gifts and branding.',
    features: [
      'Full Color',
      'Custom Design',
      'Premium Paper',
      'Wall Calendar',
      'Desk Calendar',
      'Bulk Orders',
    ],
    whatsappMsg:
      "Hi! I'd like to order Calendar Printing from Bright Ads.",
  },

  {
    id: 'packagers-1',
    badge: 'Packaging',
    image: FB.banner27,
    alt: 'Bright Ads packaging printing',
    title: 'Custom Packaging',
    subtitle: 'Branded Packaging',
    description:
      'Custom printed packaging that gives your products a premium and memorable appearance.',
    features: [
      'Custom Design',
      'Brand Printing',
      'Any Size',
      'Premium Finish',
      'Bulk Orders',
      'Fast Service',
    ],
    whatsappMsg:
      "Hi! I'd like to know more about Custom Packaging from Bright Ads.",
   
  },

  {
    id: 'books',
    badge: 'Books',
    image: FB.banner8,
    alt: 'Bright Ads book printing',
    title: 'Book Printing',
    subtitle: 'Books · Manuals · Reports',
    description:
      'Professional book and document printing with clean finishing and excellent print quality.',
    features: [
      'High Resolution',
      'Color Print',
      'Black & White',
      'Custom Size',
      'Binding',
      'Bulk Orders',
    ],
    whatsappMsg:
      "Hi! I'd like to order Book Printing from Bright Ads.",
    
  },

  {
    id: 'bottle-labels',
    badge: 'Bottle Labels',
    image: FB.banner9,
    alt: 'Bright Ads bottle label printing',
    title: 'Bottle Labels',
    subtitle: 'Product Branding',
    description:
      'Professional bottle labels that help your products stand out on the shelf.',
    features: [
      'Waterproof',
      'Gloss Finish',
      'Custom Shape',
      'Strong Adhesive',
      'Bulk Orders',
      'Sharp Colors',
    ],
    whatsappMsg:
      "Hi! I'd like to order Bottle Labels from Bright Ads.",
    
  },

  {
    id: 'bag-covers',
    badge: 'Bag Covers',
    image: FB.banner10,
    alt: 'Bright Ads bag cover printing',
    title: 'Bag Covers',
    subtitle: 'Custom Branding',
    description:
      'Custom printed covers and packaging materials for retail and product businesses.',
    features: [
      'Custom Print',
      'Brand Logo',
      'Full Color',
      'Any Size',
      'Bulk Orders',
      'Fast Delivery',
    ],
    whatsappMsg:
      "Hi! I'd like to order Bag Covers from Bright Ads.",
    
  },

  {
    id: 'bills',
    badge: 'Bills',
    image: FB.banner17,
    alt: 'Bright Ads bill printing',
    title: 'Bill Printing',
    subtitle: 'Business Bills',
    description:
      'Professional bill books and business stationery printed for your daily operations.',
    features: [
      'Custom Design',
      'Duplicate Copies',
      'Company Details',
      'Numbered Bills',
      'Bulk Orders',
      'Fast Service',
    ],
    whatsappMsg:
      "Hi! I'd like to order Bill Printing from Bright Ads.",
    
  },

  {
    id: 'packagers-2',
    badge: 'Packages',
    image: FB.banner12,
    alt: 'Bright Ads package printing',
    title: 'Product Packages',
    subtitle: 'Custom Packaging',
    description:
      'Attractive printed packaging solutions for food, retail and other products.',
    features: [
      'Custom Size',
      'Full Color',
      'Branding',
      'Premium Finish',
      'Bulk Orders',
      'Fast Delivery',
    ],
    whatsappMsg:
      "Hi! I'd like to know more about Product Packaging from Bright Ads.",
   
  },

  {
    id: 'packagers-3',
    badge: 'Packaging',
    image: FB.banner13,
    alt: 'Bright Ads custom packages',
    title: 'Custom Packages',
    subtitle: 'Made For Your Brand',
    description:
      'Packaging designed around your product, brand identity and customer experience.',
    features: [
      'Custom Design',
      'Brand Colors',
      'Premium Print',
      'Custom Shape',
      'Bulk Orders',
      'Design Help',
    ],
    whatsappMsg:
      "Hi! I'd like to know more about Custom Packages from Bright Ads.",
    
  },

  {
    id: 'labels',
    badge: 'Labels',
    image: FB.banner29,
    alt: 'Bright Ads label printing',
    title: 'Label Printing',
    subtitle: 'Product · Brand · Packaging',
    description:
      'High-quality custom labels for products, bottles, packages and business branding.',
    features: [
      'Waterproof',
      'Custom Shape',
      'Gloss',
      'Matte',
      'Roll Labels',
      'Bulk Orders',
    ],
    whatsappMsg:
      "Hi! I'd like to order Label Printing from Bright Ads.",
    
  },

  {
    id: 'leaflets',
    badge: 'Leaflets',
    image: FB.banner28,
    alt: 'Bright Ads leaflet printing',
    title: 'Leaflets',
    subtitle: 'Marketing · Promotions',
    description:
      'Professional leaflets for promotions, events, product launches and business marketing.',
    features: [
      'Full Color',
      'High Resolution',
      'Gloss & Matte',
      'Custom Size',
      'Bulk Pricing',
      'Fast Delivery',
    ],
    whatsappMsg:
      "Hi! I'd like to order Leaflets from Bright Ads.",
    
  },

  {
    id: 'lunch-box',
    badge: 'Food Packaging',
    image: FB.banner30,
    alt: 'Bright Ads lunch box printing',
    title: 'Lunch Box Printing',
    subtitle: 'Food · Restaurant · Branding',
    description:
      'Custom printed lunch boxes that make your food brand look professional and memorable.',
    features: [
      'Custom Print',
      'Food Branding',
      'Logo Print',
      'Custom Size',
      'Bulk Orders',
      'Premium Finish',
    ],
    whatsappMsg:
      "Hi! I'd like to order Lunch Box Printing from Bright Ads.",
   
  },

   {
    id: 'banner',
    badge: 'Large Format',
    image: FB.banner11,
    alt: 'Bright Ads large format banner printing',
    title: 'Banner & Flex Printing',
    subtitle: 'Outdoor · Indoor',
    description:
      'High-impact banners printed with vibrant colors and durable materials for maximum visibility.',
    features: [
      'UV Resistant',
      'Any Size',
      'Weatherproof',
      'Same Day',
      'Vivid Colors',
      'Design Help',
    ],
    whatsappMsg:
      "Hi! I'd like a quote for Banner/Flex Printing from Bright Ads.",
    
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// GALLERY
// ─────────────────────────────────────────────────────────────────────────────

const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: HERO_IMAGES[0],
    alt: 'Bright Ads printing showcase',
    aspect: 'landscape',
  },
  {
    src: FB.banner1,
    alt: 'Bright Ads printing product showcase',
    aspect: 'square',
  },
  {
    src: FB.banner27,
    alt: 'Bright Ads packaging work',
    aspect: 'portrait',
  },
  {
    src: FB.banner28,
    alt: 'Bright Ads leaflet printing',
    aspect: 'square',
  },
  {
    src: FB.banner29,
    alt: 'Bright Ads label printing',
    aspect: 'portrait',
  },
  {
    src: FB.banner5,
    alt: 'Bright Ads printing showcase',
    aspect: 'square',
  },
  {
    src: FB.banner6,
    alt: 'Bright Ads sticker printing',
    aspect: 'square',
  },
  {
    src: FB.banner7,
    alt: 'Bright Ads print products',
    aspect: 'square',
  },
  {
    src: FB.banner8,
    alt: 'Bright Ads book printing',
    aspect: 'square',
  },
  {
    src: FB.banner9,
    alt: 'Bright Ads bottle labels',
    aspect: 'square',
  },
  {
    src: FB.banner30,
    alt: 'Bright Ads lunch box printing',
    aspect: 'square',
  },
  {
    src: FB.banner11,
    alt: 'Bright Ads printing',
    aspect: 'square',
  },
  {
    src: FB.banner12,
    alt: 'Bright Ads packaging',
    aspect: 'square',
  },
  {
    src: FB.banner17,
    alt: 'Bright Ads bill printing',
    aspect: 'square',
  },
  {
    src: FB.banner14,
    alt: 'Bright Ads sticker printing',
    aspect: 'square',
  },
  {
    src: FB.banner10,
    alt: 'Bright Ads bag covers',
    aspect: 'square',
  },
  {
    src: FB.banner4,
    alt: 'Bright Ads calendar printing',
    aspect: 'square',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// TESTIMONIALS
// ─────────────────────────────────────────────────────────────────────────────

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Kasun Perera',
    location: 'Colombo',
    initial: 'K',
    color: '#F59E0B',
    text: 'Excellent quality printing! Got my business banners done here and the colors were absolutely vibrant. Fast service and very professional team.',
  },
  {
    name: 'Nimal Silva',
    location: 'Gampaha',
    initial: 'N',
    color: '#E85D26',
    text: 'Best printing shop in the area. They helped me design my business cards and the result was outstanding. Highly recommend Bright Ads!',
  },
  {
    name: 'Priya Fernando',
    location: 'Kandy',
    initial: 'P',
    color: '#10B981',
    text: 'I ordered stickers and labels for my product packaging. The quality is top-notch and they delivered on time. Will definitely order again.',
  },
  {
    name: 'Ruwan Jayawardena',
    location: 'Sigiriya',
    initial: 'R',
    color: '#6366F1',
    text: 'Amazing service! They printed our event banners overnight and the quality was perfect. The team is very helpful and responsive on WhatsApp.',
  },
  {
    name: 'Chamara Bandara',
    location: 'Dambulla',
    initial: 'C',
    color: '#EC4899',
    text: 'Very satisfied with the brochures printed for our hotel. Sharp images, great paper quality, and competitive pricing.',
  },
  {
    name: 'Sanduni Wickrama',
    location: 'Kurunegala',
    initial: 'S',
    color: '#8B5CF6',
    text: 'Ordered flex boards for our shop and they look amazing! The team was very helpful with the design and the turnaround was super fast.',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// FAQ
// ─────────────────────────────────────────────────────────────────────────────

const FAQS: FAQ[] = [
  {
    question: 'What printing services does Bright Ads offer?',
    answer:
      'We offer banners, flex boards, stickers, labels, packaging, posters, books, calendars, envelopes, bills, leaflets, lunch boxes and many other custom printing services.',
  },
  {
    question: 'How fast is the turnaround time?',
    answer:
      'We offer same-day and next-day printing for many standard orders. For large or complex orders, the turnaround time may vary. Contact us on WhatsApp for an exact timeline.',
  },
  {
    question: 'Do you offer free design assistance?',
    answer:
      'Yes. Our team can help you prepare your artwork and make sure it is suitable for printing before production.',
  },
  {
    question: 'What file formats do you accept?',
    answer:
      'We accept PDF, AI, PSD, CDR, PNG and JPG files. High-resolution artwork is recommended for the best printing results.',
  },
  {
    question: 'Do you deliver island-wide?',
    answer:
      'Yes. We provide delivery across Sri Lanka. Delivery charges and timelines depend on the destination and order size.',
  },
  {
    question: 'How can I place an order?',
    answer:
      'The easiest way is WhatsApp. Tap any Order or Get a Quote button on this website and send us your requirements. We will guide you through the process.',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// FEATURES
// ─────────────────────────────────────────────────────────────────────────────

const PRINT_SERVICES = [
  { icon: '🖨️', label: 'Digital Printing' },
  { icon: '🎨', label: 'Full Color' },
  { icon: '⚡', label: 'Same Day Print' },
  { icon: '🚚', label: 'Island-wide Delivery' },
  { icon: '✏️', label: 'Design Help' },
  { icon: '📐', label: 'Any Size & Shape' },
  { icon: '🏆', label: 'Premium Quality' },
  { icon: '💰', label: 'Best Prices' },
  { icon: '⭐', label: 'UV Printing' },
  { icon: '📦', label: 'Bulk Orders' },
  { icon: '🔄', label: 'Fast Turnaround' },
  { icon: '📱', label: 'WhatsApp Orders' },
];

// ─────────────────────────────────────────────────────────────────────────────
// INTERSECTION HOOK
// ─────────────────────────────────────────────────────────────────────────────

function useIntersection(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

// ─────────────────────────────────────────────────────────────────────────────
// WHATSAPP ICON
// ─────────────────────────────────────────────────────────────────────────────

function WAIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CHEVRON
// ─────────────────────────────────────────────────────────────────────────────

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
        transition: 'transform .3s ease',
      }}
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────────────────────

export default function BrightAdsPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const [heroIndex, setHeroIndex] = useState(0);

  const [selectedService, setSelectedService] =
    useState<Service | null>(null);

  const [selectedImage, setSelectedImage] =
    useState<string | null>(null);

  // ───────────────────────────────────────────────────────────────────────────
  // HERO SLIDER
  // ───────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // ───────────────────────────────────────────────────────────────────────────
  // SCROLL
  // ───────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', onScroll, {
      passive: true,
    });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ───────────────────────────────────────────────────────────────────────────
  // TESTIMONIAL SLIDER
  // ───────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(
        (prev) => (prev + 1) % TESTIMONIALS.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // ───────────────────────────────────────────────────────────────────────────
  // NAVIGATION
  // ───────────────────────────────────────────────────────────────────────────

  const scrollTo = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });

    setMobileMenuOpen(false);
  };

  // ───────────────────────────────────────────────────────────────────────────
  // WHATSAPP
  // ───────────────────────────────────────────────────────────────────────────

  const waLink = (message: string) =>
    `https://wa.me/94716675526?text=${encodeURIComponent(
      message
    )}`;

  // ───────────────────────────────────────────────────────────────────────────
  // INTERSECTION REFS
  // ───────────────────────────────────────────────────────────────────────────

  const aboutRef = useIntersection();
  const featuresRef = useIntersection();
  const galleryRef = useIntersection();
  const testimonialsRef = useIntersection();
  const faqRef = useIntersection();
  const contactRef = useIntersection();

  const NAV_LINKS = [
    'services',
    'about',
    'gallery',
    'contact',
  ];

  // ───────────────────────────────────────────────────────────────────────────
  // RETURN
  // ───────────────────────────────────────────────────────────────────────────

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{
        backgroundColor: '#FDF8F0',
        color: '#0F1923',
        fontFamily:
          "'DM Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      {/* ═══════════════════════════════════════════════════════════════════════
          NAVBAR
      ═══════════════════════════════════════════════════════════════════════ */}

      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: scrolled
            ? 'rgba(8,15,20,.94)'
            : 'rgba(8,15,20,.12)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          borderBottom: scrolled
            ? '1px solid rgba(255,255,255,.08)'
            : '1px solid rgba(255,255,255,.05)',
          boxShadow: scrolled
            ? '0 8px 35px rgba(0,0,0,.22)'
            : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px] md:h-[82px]">

            {/* LOGO */}
            <button
              onClick={() => scrollTo('home')}
              className="flex items-center gap-3 group"
              aria-label="Bright Ads home"
            >
              <div
                className="w-14 h-14 md:w-[62px] md:h-[62px] rounded-2xl overflow-hidden flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                style={{
                  backgroundColor: 'rgba(255,255,255,.08)',
                  border: '1px solid rgba(255,255,255,.12)',
                }}
              >
                <img
                  src="/assests/images/img1.jpg"
                  alt="Bright Ads logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="hidden xs:block">
                <div className="font-bold text-white text-lg leading-none">
                  Bright Ads
                </div>

                <div
                  className="text-[10px] mt-1 uppercase tracking-[.18em]"
                  style={{
                    color: 'rgba(255,255,255,.48)',
                  }}
                >
                  Printing Solutions
                </div>
              </div>
            </button>

            {/* DESKTOP NAV */}
            <nav
              className="hidden md:flex items-center gap-9 lg:gap-12"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((id) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="relative text-sm font-semibold capitalize transition-all duration-300 group"
                  style={{
                    color: 'rgba(255,255,255,.76)',
                  }}
                >
                  {id}

                  <span
                    className="absolute -bottom-2 left-0 right-0 h-[2px] rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                    style={{
                      backgroundColor: '#F59E0B',
                    }}
                  />
                </button>
              ))}
            </nav>

            {/* CTA */}
            <div className="flex items-center gap-3">
              <a
                href={waLink(
                  "Hi! I'd like to get a quote from Bright Ads."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 text-sm font-bold text-white transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: '#25D366',
                  borderRadius: '999px',
                  padding: '11px 21px',
                  boxShadow:
                    '0 7px 25px rgba(37,211,102,.25)',
                }}
              >
                <WAIcon size={17} />
                Order Now
              </a>

              <button
                onClick={() =>
                  setMobileMenuOpen(!mobileMenuOpen)
                }
                className="md:hidden w-11 h-11 rounded-xl flex items-center justify-center"
                style={{
                  color: '#fff',
                  backgroundColor:
                    '#ffffff14',
                  border:
                    '1px solid rgba(255,255,255,.1)',
                }}
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <line
                      x1="18"
                      y1="6"
                      x2="6"
                      y2="18"
                    />
                    <line
                      x1="6"
                      y1="6"
                      x2="18"
                      y2="18"
                    />
                  </svg>
                ) : (
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <line
                      x1="3"
                      y1="6"
                      x2="21"
                      y2="6"
                    />
                    <line
                      x1="3"
                      y1="12"
                      x2="21"
                      y2="12"
                    />
                    <line
                      x1="3"
                      y1="18"
                      x2="21"
                      y2="18"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div
          className="md:hidden overflow-hidden transition-all duration-500"
          style={{
            maxHeight: mobileMenuOpen ? '430px' : '0px',
            backgroundColor:
              'rgba(8,15,20,.97)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div className="px-4 py-5 flex flex-col gap-1">
            {NAV_LINKS.map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="text-left py-3.5 px-4 rounded-xl text-sm font-semibold capitalize transition-all hover:bg-white/10"
                style={{
                  color: 'rgba(255,255,255,.82)',
                }}
              >
                {id}
              </button>
            ))}

            <a
              href={waLink(
                "Hi! I'd like to order from Bright Ads."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-bold text-white"
              style={{
                backgroundColor: '#25D366',
              }}
            >
              <WAIcon />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════════════════════════════ */}

      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* BACKGROUND */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${HERO_IMAGES[heroIndex]}')`,
            transform: 'scale(1.05)',
            transition:
              'background-image 1.2s ease-in-out, transform 8s ease',
          }}
          aria-hidden="true"
        />

        {/* DARK CINEMATIC OVERLAY */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(
                135deg,
                rgba(5,10,15,.90) 0%,
                rgba(5,10,15,.55) 45%,
                rgba(5,10,15,.78) 100%
              )
            `,
          }}
          aria-hidden="true"
        />

        {/* GOLD GLOW */}
        <div
          className="absolute w-[450px] h-[450px] rounded-full blur-[120px] opacity-20"
          style={{
            backgroundColor: '#F59E0B',
            top: '15%',
            right: '-180px',
          }}
          aria-hidden="true"
        />

        <div
          className="absolute w-[350px] h-[350px] rounded-full blur-[100px] opacity-10"
          style={{
            backgroundColor: '#F59E0B',
            bottom: '-180px',
            left: '-100px',
          }}
          aria-hidden="true"
        />

        {/* HERO CONTENT */}
        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 text-center pt-24">

          {/* SMALL BADGE */}
          <div
            className="inline-flex items-center gap-2 mb-7 px-4 py-2 rounded-full"
            style={{
              backgroundColor:
                'rgba(255,255,255,.08)',
              border:
                '1px solid rgba(255,255,255,.12)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{
                backgroundColor: '#25D366',
              }}
            />

            <span
              className="text-[11px] sm:text-xs font-semibold uppercase tracking-[.18em]"
              style={{
                color: 'rgba(255,255,255,.82)',
              }}
            >
              Premium Printing Solutions
            </span>
          </div>

          {/* HEADLINE */}
          <h1
            className="font-bold text-white leading-[.94] mb-7"
            style={{
              fontSize:
                'clamp(3.2rem, 9vw, 7.5rem)',
              letterSpacing: '-.055em',
            }}
          >
            You Think,
            <br />
            <span
              className="relative inline-block"
              style={{
                color: '#F59E0B',
              }}
            >
              We Print
              <span
                className="absolute -bottom-2 md:-bottom-4 left-0 right-0 h-[3px] md:h-[5px] rounded-full"
                style={{
                  background:
                    'linear-gradient(90deg,#F59E0B,#D97706)',
                  opacity: .7,
                }}
              />
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p
            className="max-w-2xl mx-auto text-sm md:text-base leading-7 mb-10"
            style={{
              color: 'rgba(255,255,255,.72)',
            }}
          >
            Sri Lanka&apos;s trusted printing partner —
            vibrant banners, stickers, packaging, posters,
            labels &amp; more. Premium quality, fast
            turnaround and island-wide delivery.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">

            <a
              href={waLink(
                "Hi! I'd like to place a printing order with Bright Ads. Please share details and pricing."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 font-bold text-white transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: '#25D366',
                borderRadius: '999px',
                padding: '16px 29px',
                fontSize: '14px',
                boxShadow:
                  '0 12px 40px rgba(37,211,102,.30)',
              }}
            >
              <WAIcon size={20} />
              Order on WhatsApp
            </a>

            <button
              onClick={() => scrollTo('services')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 font-bold transition-all duration-300 hover:gap-3"
              style={{
                color: '#fff',
                backgroundColor:
                  'rgba(255,255,255,.08)',
                border:
                  '1px solid rgba(255,255,255,.16)',
                borderRadius: '999px',
                padding: '15px 27px',
                fontSize: '14px',
                backdropFilter: 'blur(10px)',
              }}
            >
              Explore Services

              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line
                  x1="5"
                  y1="12"
                  x2="19"
                  y2="12"
                />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 max-w-4xl mx-auto gap-3">

            {[
              {
                val: '4.2K+',
                lbl: 'Facebook Followers',
              },
              {
                val: '15+',
                lbl: 'Print Services',
              },
              {
                val: 'Same Day',
                lbl: 'Fast Turnaround',
              },
              {
                val: 'Island-wide',
                lbl: 'Delivery',
              },
            ].map((item) => (
              <div
                key={item.lbl}
                className="px-4 py-4 rounded-2xl"
                style={{
                  backgroundColor:
                    'rgba(255,255,255,.055)',
                  border:
                    '1px solid rgba(255,255,255,.08)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <div
                  className="font-bold text-xl md:text-2xl"
                  style={{
                    color: '#F59E0B',
                  }}
                >
                  {item.val}
                </div>

                <div
                  className="text-[10px] md:text-xs mt-1"
                  style={{
                    color:
                      'rgba(255,255,255,.5)',
                  }}
                >
                  {item.lbl}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SLIDER DOTS */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {HERO_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => setHeroIndex(index)}
              className="rounded-full transition-all duration-300"
              style={{
                width:
                  index === heroIndex
                    ? '28px'
                    : '7px',
                height: '7px',
                backgroundColor:
                  index === heroIndex
                    ? '#F59E0B'
                    : 'rgba(255,255,255,.3)',
              }}
              aria-label={`Hero image ${index + 1}`}
            />
          ))}
        </div>

        {/* SCROLL */}
        <div
          className="absolute bottom-7 right-7 hidden md:flex flex-col items-center gap-2"
          style={{
            color: 'rgba(255,255,255,.4)',
            animation:
              'scrollBounce 2s ease-in-out infinite',
          }}
        >
          <span className="text-[9px] tracking-[.25em] uppercase">
            Scroll
          </span>

          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </section>

          {/* ─────────────────────────────────────────────────────────────
    MOVING ANNOUNCEMENT STRIP
───────────────────────────────────────────────────────────── */}
<div
  className="relative w-full overflow-hidden border-y border-white/10"
  style={{
    background:
      'linear-gradient(90deg, rgba(7, 6, 6, 0.59), rgba(10, 10, 10, 0.97), rgba(0,0,0,0.96))',
    backdropFilter: 'blur(8px)',
  }}
>
  <div className="relative flex h-[50px] w-full items-center overflow-hidden text-white">

    {/* Moving track */}
    <div
      className="flex w-max items-center whitespace-nowrap"
      style={{
        animation: "marquee 24s linear infinite",
      }}
    >
      {/* Group 1 */}
      <div className="flex items-center shrink-0">
        <span className="mx-8 text-[12px] sm:text-[13px] font-medium tracking-[0.22em] uppercase text-white/85">
          BRIGHT ADS
        </span>

        <span className="text-white/30 text-lg">✦</span>

        <span className="mx-8 text-[12px] sm:text-[13px] font-medium tracking-[0.22em]  text-white/55">
          Creative Advertising Solutions
        </span>

        <span className="text-white/30 text-lg">✦</span>

        <span className="mx-8 text-[12px] sm:text-[13px] font-medium tracking-[0.22em]  text-white/85">
          Make Your Brand Shine
        </span>

        <span className="text-white/30 text-lg">✦</span>

        <span className="mx-8 text-[12px] sm:text-[13px] font-medium tracking-[0.22em] uppercase text-white/55">
          Premium Digital Experiences
        </span>

        <span className="text-white/30 text-lg">✦</span>
      </div>

      {/* Group 2 — duplicate for seamless loop */}
      <div className="flex items-center shrink-0">
        <span className="mx-8 text-[12px] sm:text-[13px] font-medium tracking-[0.22em] uppercase text-white/85">
          BRIGHT ADS
        </span>

        <span className="text-white/30 text-lg">✦</span>

        <span className="mx-8 text-[12px] sm:text-[13px] font-medium tracking-[0.22em] uppercase text-white/55">
          Creative Advertising Solutions
        </span>

        <span className="text-white/30 text-lg">✦</span>

        <span className="mx-8 text-[12px] sm:text-[13px] font-medium tracking-[0.22em] uppercase text-white/85">
          MAKE YOUR BRAND SHINE
        </span>

        <span className="text-white/30 text-lg">✦</span>

        <span className="mx-8 text-[12px] sm:text-[13px] font-medium tracking-[0.22em] uppercase text-white/55">
          Premium Digital Experiences
        </span>

        <span className="text-white/30 text-lg">✦</span>
      </div>
    </div>
  </div>

  {/* Soft edge fade */}
  <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#242424] to-transparent" />
  <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#242424] to-transparent" />
</div>

{/* Add this inside your component or global CSS */}
<style jsx>{`
  @keyframes marquee {
    0% {
      transform: translateX(0);
    }

    100% {
      transform: translateX(-50%);
    }
  }
`}</style>

          

      

      {/* ═══════════════════════════════════════════════════════════════════════
          SERVICES
      ═══════════════════════════════════════════════════════════════════════ */}

      <section
        id="services"
        className="pt-8 pb-20 md:pt-14 md:pb-28"
        style={{
          background:
            'linear-gradient(180deg,#FDF8F0 0%,#F7F1E7 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* HEADER */}
          <div
            className="mb-14"
            style={{
              opacity: 1,
            }}
          >
            <div
              className="inline-flex items-center gap-2 text-[10px] md:text-xs font-bold tracking-[.18em] uppercase mb-5 px-4 py-2 rounded-full"
              style={{
                backgroundColor:
                  'rgba(245,158,11,.12)',
                color: '#B45309',
              }}
            >
              <span>✦</span>
              What We Print
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">

              <h2
                className="font-bold leading-[1.02]"
                style={{
                  fontSize:
                    'clamp(2.4rem,5vw,4rem)',
                  letterSpacing: '-.04em',
                  color: '#0F1923',
                }}
              >
                Our Printing
                <br />
                <span
                  style={{
                    color: '#F59E0B',
                  }}
                >
                  Services
                </span>
              </h2>

              <p
                className="max-w-lg text-sm md:text-base leading-7"
                style={{
                  color: '#61717C',
                }}
              >
                From large-format banners to custom
                packaging — we turn your ideas into
                professional printed products.
              </p>
            </div>
          </div>

          {/* SERVICE GRID */}
           {/* ═══════════════════════════════════════════════════════════════════════
    COMPACT PREMIUM SERVICE GRID
═══════════════════════════════════════════════════════════════════════ */}

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

  {SERVICES.map((svc, index) => {
    const serviceImages =
      svc.images && svc.images.length > 0
        ? [svc.image, ...svc.images].slice(0, 4)
        : [svc.image];

    const hasMultipleImages = serviceImages.length > 1;

    return (
      <div
        key={`${svc.id}-${index}`}
        className={`group relative overflow-hidden rounded-[24px] cursor-pointer ${
          svc.span || ''
        }`}
        onClick={() => {
          if (svc.images && svc.images.length > 0) {
            setSelectedService(svc);
            setSelectedImage(svc.images[0]);
          }
        }}
        style={{
          minHeight: '405px',
          background:
            'linear-gradient(145deg,#171E26,#0C1218)',
          border:
            '1px solid rgba(255,255,255,.08)',
          boxShadow:
            '0 12px 40px rgba(0,0,0,.25)',
          transition:
            'transform .4s ease, box-shadow .4s ease, border-color .4s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform =
            'translateY(-5px)';
          e.currentTarget.style.boxShadow =
            '0 20px 50px rgba(0,0,0,.38)';
          e.currentTarget.style.borderColor =
            'rgba(245,158,11,.28)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform =
            'translateY(0)';
          e.currentTarget.style.boxShadow =
            '0 12px 40px rgba(0,0,0,.25)';
          e.currentTarget.style.borderColor =
            'rgba(255,255,255,.08)';
        }}
      >

        {/* GOLD GLOW */}
        <div
          className="absolute -top-16 -right-16 w-32 h-32 rounded-full blur-[60px] opacity-20 pointer-events-none"
          style={{
            backgroundColor: '#F59E0B',
          }}
        />

        {/* NUMBER */}
        <div
          className="absolute top-4 right-4 z-30 text-[9px] font-bold tracking-[.18em]"
          style={{
            color: 'rgba(255,255,255,.30)',
          }}
        >
          {String(index + 1).padStart(2, '0')}
        </div>

        {/* BADGE */}
        <div className="absolute top-4 left-4 z-30">
          <span
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[8px] font-bold uppercase tracking-[.12em]"
            style={{
              background:
                'rgba(245,158,11,.94)',
              color: '#111820',
              boxShadow:
                '0 5px 18px rgba(245,158,11,.16)',
            }}
          >
            <span>✦</span>
            {svc.badge}
          </span>
        </div>

        {/* ═══════════════════════════════════════════════════════════════
            COMPACT IMAGE AREA
        ═══════════════════════════════════════════════════════════════ */}

        <div className="relative mx-2.5 mt-2.5 pt-11">

          {hasMultipleImages ? (

            /* 4 PHOTO GRID */
            <div
              className="grid grid-cols-2 gap-1.5 rounded-[19px] overflow-hidden p-1.5"
              style={{
                height: '190px',
                background:
                  'linear-gradient(145deg,#090E13,#05090D)',
              }}
            >

              {serviceImages.map(
                (image, imageIndex) => (
                  <div
                    key={`${image}-${imageIndex}`}
                    className="relative overflow-hidden rounded-[13px]"
                    style={{
                      background:
                        '#111820',
                      border:
                        '1px solid rgba(255,255,255,.05)',
                    }}
                  >

                    <img
                      src={image}
                      alt={`${svc.title} ${
                        imageIndex + 1
                      }`}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-contain"
                      style={{
                        padding: '5px',
                        display: 'block',
                      }}
                    />

                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(145deg,rgba(255,255,255,.025),transparent 60%)',
                      }}
                    />
                  </div>
                )
              )}

              {/* VIEW */}
              <div
                className="absolute bottom-2 right-2 px-2 py-1 rounded-full text-[7px] font-bold"
                style={{
                  background:
                    'rgba(0,0,0,.65)',
                  color:
                    'rgba(255,255,255,.82)',
                  backdropFilter:
                    'blur(7px)',
                }}
              >
                VIEW
              </div>

            </div>

          ) : (

            /* SINGLE PHOTO */
            <div
              className="relative rounded-[19px] overflow-hidden"
              style={{
                height: '190px',
                background:
                  'linear-gradient(145deg,#111820,#080C10)',
              }}
            >

              <img
                src={svc.image}
                alt={svc.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-contain"
                style={{
                  padding: '8px',
                  display: 'block',
                }}
              />

              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  boxShadow:
                    'inset 0 0 0 1px rgba(255,255,255,.06)',
                }}
              />

            </div>
          )}

          {/* GOLD LINE */}
          <div
            className="absolute left-4 right-4 bottom-[-1px] h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-400"
            style={{
              background:
                'linear-gradient(90deg,transparent,#F59E0B,transparent)',
            }}
          />

        </div>

        {/* ═══════════════════════════════════════════════════════════════
            CONTENT
        ═══════════════════════════════════════════════════════════════ */}

        <div className="relative z-10 px-4 pt-4 pb-4">

          {/* SUBTITLE */}
          <div
            className="text-[8px] font-bold uppercase tracking-[.16em] mb-1.5"
            style={{
              color: '#F59E0B',
            }}
          >
            {svc.subtitle}
          </div>

          {/* TITLE */}
          <h3
            className="font-bold text-[18px] leading-tight mb-1.5"
            style={{
              color: '#FFFFFF',
              letterSpacing: '-.025em',
            }}
          >
            {svc.title}
          </h3>

          {/* DESCRIPTION */}
          <p
            className="text-[11px] leading-[1.45] line-clamp-2 mb-3"
            style={{
              color:
                'rgba(255,255,255,.50)',
            }}
          >
            {svc.description ||
              'Premium quality printing with fast turnaround.'}
          </p>

          {/* BOTTOM */}
          <div className="flex items-center justify-between gap-2">

            {/* FEATURES */}
            <div className="flex flex-wrap gap-1 min-w-0">

              {svc.features
                .slice(0, 2)
                .map((feature) => (
                  <span
                    key={feature}
                    className="px-2 py-1 rounded-full text-[7px] font-semibold whitespace-nowrap"
                    style={{
                      background:
                        'rgba(255,255,255,.055)',
                      color:
                        'rgba(255,255,255,.66)',
                      border:
                        '1px solid rgba(255,255,255,.07)',
                    }}
                  >
                    {feature}
                  </span>
                ))}

            </div>

            {/* QUOTE */}
            <a
              href={waLink(svc.whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) =>
                e.stopPropagation()
              }
              className="flex-shrink-0 flex items-center gap-1 px-3 py-2 rounded-full text-[8px] font-bold text-white transition-all duration-300 hover:scale-105"
              style={{
                background:
                  'linear-gradient(135deg,#25D366,#16A34A)',
                boxShadow:
                  '0 5px 16px rgba(37,211,102,.18)',
              }}
            >
              <WAIcon size={10} />
              Quote
            </a>

          </div>

        </div>

        {/* HOVER LIGHT */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(circle at 50% 8%,rgba(245,158,11,.07),transparent 38%)',
          }}
        />

      </div>
    );
  })}

</div>

          {/* MORE SERVICES */}
          <div
            className="mt-10 p-6 md:p-8 rounded-[26px]"
            style={{
              background:
                'linear-gradient(135deg,#0F1923,#182B38)',
              boxShadow:
                '0 20px 60px rgba(15,25,35,.15)',
            }}
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{
                      backgroundColor:
                        '#F59E0B',
                    }}
                  />

                  <div className="font-bold text-white text-lg">
                    Need Something Else?
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {[
                    'Business Cards',
                    'T-Shirt Printing',
                    'Mug Printing',
                    'Vehicle Wraps',
                    'ID Cards',
                    'Notebooks',
                    'Standees',
                    'Packaging',
                  ].map((item) => (
                    <span
                      key={item}
                      className="text-xs md:text-sm"
                      style={{
                        color:
                          'rgba(255,255,255,.52)',
                      }}
                    >
                      • {item}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={waLink(
                  "Hi! I'd like to know more about your printing services at Bright Ads."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 flex items-center justify-center gap-2 text-sm font-bold text-white px-6 py-3.5 rounded-full transition-all hover:scale-105"
                style={{
                  backgroundColor:
                    '#25D366',
                  boxShadow:
                    '0 8px 25px rgba(37,211,102,.25)',
                }}
              >
                <WAIcon />
                Ask About Any Service
              </a>
            </div>
          </div>
        </div>

        {/* SERVICE IMAGE MODAL */}
        {selectedService && selectedImage && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-3 md:p-6"
            style={{
              backgroundColor:
                'rgba(0,0,0,.88)',
              backdropFilter: 'blur(10px)',
            }}
            onClick={() => {
              setSelectedService(null);
              setSelectedImage(null);
            }}
          >
            <div
              className="relative w-full max-w-6xl rounded-[28px] p-4 md:p-6"
              style={{
                backgroundColor:
                  '#FFFFFF',
                boxShadow:
                  '0 30px 100px rgba(0,0,0,.4)',
              }}
              onClick={(e) =>
                e.stopPropagation()
              }
            >
              {/* CLOSE */}
              <button
                onClick={() => {
                  setSelectedService(null);
                  setSelectedImage(null);
                }}
                className="absolute right-4 top-4 z-20 w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold"
                style={{
                  backgroundColor:
                    'rgba(15,25,35,.9)',
                  color: '#fff',
                }}
                aria-label="Close"
              >
                ×
              </button>

              {/* TITLE */}
              <div className="pr-14 mb-4">
                <div
                  className="text-[10px] font-bold uppercase tracking-[.18em] mb-1"
                  style={{
                    color: '#D97706',
                  }}
                >
                  {selectedService.badge}
                </div>

                <h3
                  className="font-bold text-xl md:text-2xl"
                  style={{
                    color: '#0F1923',
                  }}
                >
                  {selectedService.title}
                </h3>
              </div>

              {/* MAIN IMAGE */}
              <div
                className="w-full h-[55vh] md:h-[62vh] flex items-center justify-center rounded-2xl overflow-hidden"
                style={{
                  backgroundColor:
                    '#F5F5F5',
                }}
              >
                <img
                  src={selectedImage}
                  alt={selectedService.title}
                  className="max-w-full max-h-full object-contain rounded-xl"
                />
              </div>

              {/* THUMBNAILS */}
              <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
                {selectedService.images?.map(
                  (image, index) => (
                    <button
                      key={image + index}
                      onClick={() =>
                        setSelectedImage(
                          image
                        )
                      }
                      className="flex-shrink-0 rounded-xl overflow-hidden transition-all"
                      style={{
                        border:
                          selectedImage ===
                          image
                            ? '3px solid #F59E0B'
                            : '3px solid transparent',
                        opacity:
                          selectedImage ===
                          image
                            ? 1
                            : 0.65,
                      }}
                    >
                      <img
                        src={image}
                        alt={`${selectedService.title} ${index + 1}`}
                        className="w-20 h-20 md:w-24 md:h-24 object-cover"
                      />
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          ABOUT
      ═══════════════════════════════════════════════════════════════════════ */}

      <section
        id="about"
        className="py-20 md:py-28 overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg,#0B141B,#142733)',
        }}
      >
        <div
          ref={aboutRef.ref}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          style={{
            opacity: aboutRef.visible ? 1 : 0,
            transform: aboutRef.visible
              ? 'none'
              : 'translateY(30px)',
            transition:
              'opacity .8s ease,transform .8s ease',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* IMAGES */}
            <div className="relative">

              <div className="grid grid-cols-2 gap-4">

                <div className="space-y-4">
                  <div
                    className="rounded-[24px] overflow-hidden"
                    style={{
                      height: '230px',
                    }}
                  >
                    <img
                      src={FB.banner28}
                      alt="Bright Ads printing products"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <div
                    className="rounded-[24px] overflow-hidden"
                    style={{
                      height: '155px',
                    }}
                  >
                    <img
                      src={FB.banner27}
                      alt="Bright Ads custom printing"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="space-y-4 mt-9">
                  <div
                    className="rounded-[24px] overflow-hidden"
                    style={{
                      height: '155px',
                    }}
                  >
                    <img
                      src={FB.banner29}
                      alt="Bright Ads print work"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <div
                    className="rounded-[24px] overflow-hidden"
                    style={{
                      height: '230px',
                    }}
                  >
                    <img
                      src={FB.banner16}
                      alt="Bright Ads printing output"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              {/* FLOATING BADGE */}
              <div
                className="absolute -bottom-5 -right-2 md:right-4 px-6 py-5 rounded-2xl"
                style={{
                  background:
                    'linear-gradient(135deg,#F59E0B,#D97706)',
                  boxShadow:
                    '0 15px 45px rgba(245,158,11,.3)',
                }}
              >
                <div
                  className="font-bold text-2xl"
                  style={{
                    color: '#0F1923',
                  }}
                >
                  4.2K+
                </div>

                <div
                  className="text-[10px] font-bold uppercase tracking-wider"
                  style={{
                    color:
                      'rgba(15,25,35,.65)',
                  }}
                >
                  Happy Followers
                </div>
              </div>
            </div>

            {/* TEXT */}
            <div>

              <div
                className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[.18em] uppercase mb-6 px-4 py-2 rounded-full"
                style={{
                  backgroundColor:
                    'rgba(245,158,11,.12)',
                  color: '#F59E0B',
                }}
              >
                ✦ About Bright Ads
              </div>

              <h2
                className="font-bold text-white mb-6 leading-[1.05]"
                style={{
                  fontSize:
                    'clamp(2.2rem,4.5vw,3.6rem)',
                  letterSpacing: '-.04em',
                }}
              >
                Your Vision,
                <br />
                <span
                  style={{
                    color: '#F59E0B',
                  }}
                >
                  Printed Perfectly
                </span>
              </h2>

              <p
                className="text-sm md:text-base leading-7 mb-5"
                style={{
                  color:
                    'rgba(255,255,255,.64)',
                }}
              >
                Bright Ads is a printing partner
                focused on delivering professional
                quality prints with vibrant colors,
                sharp details and reliable service.
              </p>

              <p
                className="text-sm md:text-base leading-7 mb-8"
                style={{
                  color:
                    'rgba(255,255,255,.64)',
                }}
              >
                From banners and labels to custom
                packaging and business stationery,
                we help turn your ideas into products
                that look professional.
              </p>

              {/* INFO */}
              <div className="space-y-3 mb-8">

                {[
                  {
                    icon: '📱',
                    label: 'WhatsApp',
                    value: '+94 71 667 5526',
                  },
                  {
                    icon: '📧',
                    label: 'Email',
                    value: 'brightads07@gmail.com',
                  },
                  {
                    icon: '🚚',
                    label: 'Delivery',
                    value: 'Island-wide Sri Lanka',
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 p-3.5 rounded-2xl"
                    style={{
                      backgroundColor:
                        'rgba(255,255,255,.045)',
                      border:
                        '1px solid rgba(255,255,255,.07)',
                    }}
                  >
                    <div className="text-xl">
                      {item.icon}
                    </div>

                    <div>
                      <div
                        className="text-[10px] uppercase tracking-wider font-bold"
                        style={{
                          color:
                            '#F59E0B',
                        }}
                      >
                        {item.label}
                      </div>

                      <div
                        className="text-sm font-semibold"
                        style={{
                          color:
                            'rgba(255,255,255,.82)',
                        }}
                      >
                        {item.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href={waLink(
                  "Hi! I'd like to learn more about Bright Ads printing services."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-bold text-white transition-all hover:scale-105"
                style={{
                  backgroundColor:
                    '#25D366',
                  borderRadius: '999px',
                  padding: '14px 25px',
                  fontSize: '13px',
                  boxShadow:
                    '0 10px 30px rgba(37,211,102,.25)',
                }}
              >
                <WAIcon />
                Chat With Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          FEATURES
      ═══════════════════════════════════════════════════════════════════════ */}

      <section
        className="py-16 md:py-20"
        style={{
          background:
            'linear-gradient(180deg,#E8E0D2,#F5EFE6)',
        }}
      >
        <div
          ref={featuresRef.ref}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          style={{
            opacity: featuresRef.visible
              ? 1
              : 0,
            transform:
              featuresRef.visible
                ? 'none'
                : 'translateY(25px)',
            transition:
              'opacity .7s ease,transform .7s ease',
          }}
        >

          <div className="text-center mb-12">

            <div
              className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[.18em] uppercase mb-4 px-4 py-2 rounded-full"
              style={{
                backgroundColor:
                  'rgba(245,158,11,.12)',
                color: '#B45309',
              }}
            >
              Why Bright Ads
            </div>

            <h2
              className="font-bold text-2xl md:text-4xl"
              style={{
                color: '#0F1923',
                letterSpacing: '-.03em',
              }}
            >
              Everything You Need
              <span
                style={{
                  color: '#D97706',
                }}
              >
                {' '}
                Under One Roof
              </span>
            </h2>

            <p
              className="text-sm mt-3"
              style={{
                color: '#697984',
              }}
            >
              Professional printing with speed,
              quality and convenience.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">

            {PRINT_SERVICES.map(
              (item, index) => (
                <div
                  key={item.label}
                  className="group flex flex-col items-center gap-3 p-5 rounded-[22px] text-center transition-all duration-300 hover:-translate-y-2"
                  style={{
                    backgroundColor:
                      '#FFFFFF',
                    boxShadow:
                      '0 5px 20px rgba(15,25,35,.06)',
                    animationDelay: `${index * 0.04}s`,
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor:
                        '#FFF7E6',
                    }}
                  >
                    {item.icon}
                  </div>

                  <span
                    className="text-[10px] md:text-xs font-bold leading-tight"
                    style={{
                      color: '#172633',
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          GALLERY
      ═══════════════════════════════════════════════════════════════════════ */}

      <section
        id="gallery"
        className="py-20 md:py-28"
        style={{
          backgroundColor: '#FDF8F0',
        }}
      >
        <div
          ref={galleryRef.ref}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          style={{
            opacity: galleryRef.visible
              ? 1
              : 0,
            transform:
              galleryRef.visible
                ? 'none'
                : 'translateY(30px)',
            transition:
              'opacity .8s ease,transform .8s ease',
          }}
        >

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">

            <div>
              <div
                className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[.18em] uppercase mb-4 px-4 py-2 rounded-full"
                style={{
                  backgroundColor:
                    'rgba(245,158,11,.12)',
                  color: '#B45309',
                }}
              >
                ✦ Our Work
              </div>

              <h2
                className="font-bold leading-none"
                style={{
                  fontSize:
                    'clamp(2.2rem,4vw,3.5rem)',
                  color: '#0F1923',
                  letterSpacing: '-.04em',
                }}
              >
                Print Gallery
              </h2>
            </div>

            <p
              className="max-w-sm text-sm leading-6"
              style={{
                color: '#697984',
              }}
            >
              A glimpse of our printing work.
              Click any image to view it in
              full size.
            </p>
          </div>

          {/* GRID */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

            {GALLERY_IMAGES.map(
              (image, index) => (
                <button
                  key={image.src + index}
                  onClick={() => {
                    setGalleryIndex(index);
                    setGalleryOpen(true);
                  }}
                  className={`group relative overflow-hidden rounded-[22px] focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                    image.aspect ===
                    'landscape'
                      ? 'col-span-2'
                      : image.aspect ===
                        'portrait'
                      ? 'row-span-2'
                      : ''
                  }`}
                  style={{
                    height:
                      image.aspect ===
                      'portrait'
                        ? '370px'
                        : '185px',
                    boxShadow:
                      '0 6px 22px rgba(15,25,35,.08)',
                  }}
                  aria-label={`View ${image.alt}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />

                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                    style={{
                      backgroundColor:
                        'rgba(15,25,35,.55)',
                    }}
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{
                        backgroundColor:
                          'rgba(255,255,255,.95)',
                      }}
                    >
                      <svg
                        width="19"
                        height="19"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#0F1923"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      >
                        <circle
                          cx="11"
                          cy="11"
                          r="8"
                        />
                        <line
                          x1="21"
                          y1="21"
                          x2="16.65"
                          y2="16.65"
                        />
                      </svg>
                    </div>
                  </div>
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          GALLERY LIGHTBOX
      ═══════════════════════════════════════════════════════════════════════ */}

      {galleryOpen && (
        <div
          className="fixed inset-0 z-[9998] flex items-center justify-center p-4"
          style={{
            backgroundColor:
              'rgba(0,0,0,.94)',
            backdropFilter: 'blur(10px)',
          }}
          onClick={() =>
            setGalleryOpen(false)
          }
          role="dialog"
          aria-modal="true"
        >

          {/* CLOSE */}
          <button
            className="absolute top-5 right-5 w-11 h-11 rounded-full flex items-center justify-center text-white"
            style={{
              backgroundColor:
                'rgba(255,255,255,.1)',
            }}
            onClick={() =>
              setGalleryOpen(false)
            }
            aria-label="Close gallery"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <line
                x1="18"
                y1="6"
                x2="6"
                y2="18"
              />
              <line
                x1="6"
                y1="6"
                x2="18"
                y2="18"
              />
            </svg>
          </button>

          {/* PREVIOUS */}
          <button
            className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-white"
            style={{
              backgroundColor:
                'rgba(255,255,255,.1)',
            }}
            onClick={(e) => {
              e.stopPropagation();

              setGalleryIndex(
                (index) =>
                  (index -
                    1 +
                    GALLERY_IMAGES.length) %
                  GALLERY_IMAGES.length
              );
            }}
            aria-label="Previous image"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* IMAGE */}
          <img
            src={
              GALLERY_IMAGES[
                galleryIndex
              ].src
            }
            alt={
              GALLERY_IMAGES[
                galleryIndex
              ].alt
            }
            className="max-w-[88vw] max-h-[82vh] rounded-2xl object-contain"
            onClick={(e) =>
              e.stopPropagation()
            }
          />

          {/* NEXT */}
          <button
            className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-white"
            style={{
              backgroundColor:
                'rgba(255,255,255,.1)',
            }}
            onClick={(e) => {
              e.stopPropagation();

              setGalleryIndex(
                (index) =>
                  (index + 1) %
                  GALLERY_IMAGES.length
              );
            }}
            aria-label="Next image"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* COUNTER */}
          <div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium"
            style={{
              color:
                'rgba(255,255,255,.55)',
            }}
          >
            {galleryIndex + 1} /{' '}
            {GALLERY_IMAGES.length}
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════════════════════════════════════ */}

      <section
        className="py-20 md:py-28"
        style={{
          background:
            'linear-gradient(135deg,#0D1921,#172B37)',
        }}
      >
        <div
          ref={testimonialsRef.ref}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          style={{
            opacity:
              testimonialsRef.visible
                ? 1
                : 0,
            transform:
              testimonialsRef.visible
                ? 'none'
                : 'translateY(30px)',
            transition:
              'opacity .8s ease,transform .8s ease',
          }}
        >

          <div className="text-center mb-12">

            <div
              className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[.18em] uppercase mb-4 px-4 py-2 rounded-full"
              style={{
                backgroundColor:
                  'rgba(245,158,11,.12)',
                color: '#F59E0B',
              }}
            >
              ✦ Client Reviews
            </div>

            <h2
              className="font-bold text-white"
              style={{
                fontSize:
                  'clamp(2rem,4vw,3.2rem)',
                letterSpacing: '-.04em',
              }}
            >
              What Our Clients Say
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">

            <div
              className="p-7 md:p-10 rounded-[30px] text-center relative"
              style={{
                backgroundColor:
                  'rgba(255,255,255,.055)',
                border:
                  '1px solid rgba(255,255,255,.1)',
                backdropFilter:
                  'blur(15px)',
              }}
            >

              {/* STARS */}
              <div className="flex justify-center gap-1 mb-5">
                {[1, 2, 3, 4, 5].map(
                  (star) => (
                    <span
                      key={star}
                      style={{
                        color: '#F59E0B',
                      }}
                    >
                      ★
                    </span>
                  )
                )}
              </div>

              <div
                className="text-5xl font-serif mb-2"
                style={{
                  color: '#F59E0B',
                }}
              >
                &ldquo;
              </div>

              <p
                className="text-sm md:text-lg leading-7 mb-7"
                style={{
                  color:
                    'rgba(255,255,255,.78)',
                }}
              >
                {
                  TESTIMONIALS[
                    activeTestimonial
                  ].text
                }
              </p>

              <div className="flex items-center justify-center gap-3">

                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm"
                  style={{
                    backgroundColor:
                      TESTIMONIALS[
                        activeTestimonial
                      ].color,
                    color: '#fff',
                  }}
                >
                  {
                    TESTIMONIALS[
                      activeTestimonial
                    ].initial
                  }
                </div>

                <div className="text-left">
                  <div className="font-bold text-sm text-white">
                    {
                      TESTIMONIALS[
                        activeTestimonial
                      ].name
                    }
                  </div>

                  <div
                    className="text-xs"
                    style={{
                      color:
                        'rgba(255,255,255,.42)',
                    }}
                  >
                    🇱🇰{' '}
                    {
                      TESTIMONIALS[
                        activeTestimonial
                      ].location
                    }
                  </div>
                </div>
              </div>
            </div>

            {/* DOTS */}
            <div className="flex items-center justify-center gap-2 mt-7">
              {TESTIMONIALS.map(
                (_, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      setActiveTestimonial(
                        index
                      )
                    }
                    className="rounded-full transition-all duration-300"
                    style={{
                      width:
                        index ===
                        activeTestimonial
                          ? '25px'
                          : '7px',
                      height: '7px',
                      backgroundColor:
                        index ===
                        activeTestimonial
                          ? '#F59E0B'
                          : 'rgba(255,255,255,.2)',
                    }}
                    aria-label={`Review ${
                      index + 1
                    }`}
                  />
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          FAQ
      ═══════════════════════════════════════════════════════════════════════ */}

      <section
        className="py-20 md:py-28"
        style={{
          background:
            'linear-gradient(180deg,#EEE8DE,#F8F3EB)',
        }}
      >
        <div
          ref={faqRef.ref}
          className="max-w-3xl mx-auto px-4 sm:px-6"
          style={{
            opacity: faqRef.visible
              ? 1
              : 0,
            transform:
              faqRef.visible
                ? 'none'
                : 'translateY(30px)',
            transition:
              'opacity .8s ease,transform .8s ease',
          }}
        >

          <div className="text-center mb-12">

            <div
              className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[.18em] uppercase mb-4 px-4 py-2 rounded-full"
              style={{
                backgroundColor:
                  'rgba(245,158,11,.12)',
                color: '#B45309',
              }}
            >
              FAQ
            </div>

            <h2
              className="font-bold"
              style={{
                fontSize:
                  'clamp(2rem,4vw,3.2rem)',
                color: '#0F1923',
                letterSpacing: '-.04em',
              }}
            >
              Common Questions
            </h2>
          </div>

          <div className="space-y-3">

            {FAQS.map((faq, index) => {
              const isOpen =
                openFaq === index;

              return (
                <div
                  key={faq.question}
                  className="rounded-[20px] overflow-hidden transition-all duration-300"
                  style={{
                    backgroundColor:
                      '#FFFFFF',
                    boxShadow: isOpen
                      ? '0 12px 35px rgba(15,25,35,.12)'
                      : '0 3px 12px rgba(15,25,35,.05)',
                  }}
                >
                  <button
                    onClick={() =>
                      setOpenFaq(
                        isOpen
                          ? null
                          : index
                      )
                    }
                    className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left"
                    aria-expanded={
                      isOpen
                    }
                  >
                    <span
                      className="font-bold text-sm md:text-base"
                      style={{
                        color:
                          '#0F1923',
                      }}
                    >
                      {faq.question}
                    </span>

                    <span
                      className="flex-shrink-0"
                      style={{
                        color:
                          '#F59E0B',
                      }}
                    >
                      <ChevronIcon
                        open={isOpen}
                      />
                    </span>
                  </button>

                  <div
                    className="overflow-hidden transition-all duration-300"
                    style={{
                      maxHeight: isOpen
                        ? '220px'
                        : '0px',
                    }}
                  >
                    <p
                      className="px-5 md:px-6 pb-6 text-sm leading-6"
                      style={{
                        color:
                          '#647580',
                      }}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          CONTACT
      ═══════════════════════════════════════════════════════════════════════ */}

      <section
        id="contact"
        className="py-20 md:py-28"
        style={{
          background:
            'linear-gradient(135deg,#0B141B,#142733)',
        }}
      >
        <div
          ref={contactRef.ref}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          style={{
            opacity: contactRef.visible
              ? 1
              : 0,
            transform:
              contactRef.visible
                ? 'none'
                : 'translateY(30px)',
            transition:
              'opacity .8s ease,transform .8s ease',
          }}
        >

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* LEFT */}
            <div>

              <div
                className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[.18em] uppercase mb-6 px-4 py-2 rounded-full"
                style={{
                  backgroundColor:
                    'rgba(245,158,11,.12)',
                  color: '#F59E0B',
                }}
              >
                ✦ Get In Touch
              </div>

              <h2
                className="font-bold text-white mb-6 leading-[1.02]"
                style={{
                  fontSize:
                    'clamp(2.3rem,4.5vw,3.8rem)',
                  letterSpacing: '-.04em',
                }}
              >
                Ready to Print?
                <br />
                <span
                  style={{
                    color: '#F59E0B',
                  }}
                >
                  Let&apos;s Talk!
                </span>
              </h2>

              <p
                className="text-sm md:text-base leading-7 mb-8 max-w-xl"
                style={{
                  color:
                    'rgba(255,255,255,.62)',
                }}
              >
                Send us your design or simply tell
                us what you need. We&apos;ll help you
                choose the right printing solution.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">

                <a
                  href={waLink(
                    "Hi! I'd like to place a printing order with Bright Ads. Please share details."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 font-bold text-white transition-all hover:scale-105"
                  style={{
                    backgroundColor:
                      '#25D366',
                    borderRadius: '999px',
                    padding:
                      '15px 26px',
                    fontSize: '13px',
                    boxShadow:
                      '0 10px 30px rgba(37,211,102,.25)',
                  }}
                >
                  <WAIcon size={19} />
                  Order on WhatsApp
                </a>

                <a
                  href="tel:+94716675526"
                  className="flex items-center justify-center gap-2 font-bold transition-all hover:scale-105"
                  style={{
                    backgroundColor:
                      'rgba(255,255,255,.06)',
                    color:
                      'rgba(255,255,255,.82)',
                    borderRadius:
                      '999px',
                    padding:
                      '15px 26px',
                    fontSize: '13px',
                    border:
                      '1px solid rgba(255,255,255,.12)',
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .84h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  Call Us
                </a>
              </div>
            </div>

            {/* RIGHT CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {[
                {
                  icon: '📱',
                  title: 'WhatsApp',
                  value: '+94 71 667 5526',
                  sub: 'Fastest response',
                  href: waLink(
                    "Hi! I'd like to contact Bright Ads."
                  ),
                },
                {
                  icon: '📧',
                  title: 'Email',
                  value:
                    'brightads07@gmail.com',
                  sub: 'Detailed inquiries',
                  href:
                    'mailto:brightads07@gmail.com',
                },
                {
                  icon: '🚚',
                  title: 'Delivery',
                  value: 'Island-wide',
                  sub: 'Across Sri Lanka',
                  href: '#',
                },
                {
                  icon: '⚡',
                  title: 'Turnaround',
                  value: 'Same Day',
                  sub: 'For urgent orders',
                  href: waLink(
                    "Hi! I need urgent same-day printing from Bright Ads."
                  ),
                },
              ].map((card) => (
                <a
                  key={card.title}
                  href={card.href}
                  target={
                    card.href.startsWith(
                      'http'
                    )
                      ? '_blank'
                      : undefined
                  }
                  rel={
                    card.href.startsWith(
                      'http'
                    )
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className="group p-5 md:p-6 rounded-[22px] transition-all duration-300 hover:-translate-y-2"
                  style={{
                    backgroundColor:
                      'rgba(255,255,255,.05)',
                    border:
                      '1px solid rgba(255,255,255,.09)',
                  }}
                >
                  <div className="text-2xl mb-4 transition-transform duration-300 group-hover:scale-110">
                    {card.icon}
                  </div>

                  <div
                    className="text-[10px] font-bold uppercase tracking-wider mb-1"
                    style={{
                      color: '#F59E0B',
                    }}
                  >
                    {card.title}
                  </div>

                  <div className="font-bold text-sm text-white mb-1">
                    {card.value}
                  </div>

                  <div
                    className="text-[10px]"
                    style={{
                      color:
                        'rgba(255,255,255,.4)',
                    }}
                  >
                    {card.sub}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════════════════════════════ */}

      <footer
        style={{
          backgroundColor: '#070D12',
          borderTop:
            '1px solid rgba(255,255,255,.06)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-7">

            {/* LOGO */}
            <button
              onClick={() =>
                scrollTo('home')
              }
              className="flex items-center gap-3 text-left"
            >
              <div
                className="w-12 h-12 rounded-xl overflow-hidden"
                style={{
                  backgroundColor:
                    'rgba(255,255,255,.06)',
                }}
              >
                <img
                  src="/assests/images/img1.jpg"
                  alt="Bright Ads"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <div className="font-bold text-white">
                  Bright Ads
                </div>

                <div
                  className="text-[10px] mt-1"
                  style={{
                    color:
                      'rgba(255,255,255,.38)',
                  }}
                >
                  You Think, We Print
                </div>
              </div>
            </button>

            {/* LINKS */}
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {NAV_LINKS.map((id) => (
                <button
                  key={id}
                  onClick={() =>
                    scrollTo(id)
                  }
                  className="text-xs capitalize transition-colors hover:text-white"
                  style={{
                    color:
                      'rgba(255,255,255,.4)',
                  }}
                >
                  {id}
                </button>
              ))}
            </div>

            {/* SOCIAL */}
            <div className="flex items-center gap-3">

              <a
                href={waLink(
                  "Hi! I'd like to contact Bright Ads."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all hover:scale-110"
                style={{
                  backgroundColor:
                    '#25D366',
                }}
                aria-label="WhatsApp"
              >
                <WAIcon size={17} />
              </a>

              <a
                href="https://www.facebook.com/share/1DjtyhMfD4/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all hover:scale-110"
                style={{
                  backgroundColor:
                    '#1877F2',
                }}
                aria-label="Facebook"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>

          <div
            className="mt-8 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
            style={{
              borderTop:
                '1px solid rgba(255,255,255,.06)',
            }}
          >
            <p
              className="text-[10px]"
              style={{
                color:
                  'rgba(255,255,255,.28)',
              }}
            >
              © 2026 Bright Ads. All
              rights reserved.
            </p>

            <p
              className="text-[10px]"
              style={{
                color:
                  'rgba(255,255,255,.28)',
              }}
            >
              Premium Printing Solutions
              · Sri Lanka
            </p>
          </div>
        </div>
      </footer>

      {/* ═══════════════════════════════════════════════════════════════════════
          FLOATING WHATSAPP
      ═══════════════════════════════════════════════════════════════════════ */}

      <a
        href={waLink(
          "Hi! I'd like to place a printing order with Bright Ads."
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-40 flex items-center gap-2 font-bold text-white transition-all duration-300 hover:scale-110"
        style={{
          backgroundColor: '#25D366',
          borderRadius: '999px',
          padding: '14px 19px',
          boxShadow:
            '0 10px 35px rgba(37,211,102,.42)',
          fontSize: '13px',
          animation:
            'whatsappPulse 2.5s infinite',
        }}
        aria-label="Order on WhatsApp"
      >
        <WAIcon size={20} />
        <span className="hidden sm:inline">
          Order Now
        </span>
      </a>

      {/* ═══════════════════════════════════════════════════════════════════════
          GLOBAL ANIMATIONS
      ═══════════════════════════════════════════════════════════════════════ */}

      <style>{`
        html {
          scroll-behavior: smooth;
        }

        @keyframes scrollBounce {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(8px);
          }
        }

        @keyframes whatsappPulse {
          0% {
            box-shadow:
              0 0 0 0 rgba(37,211,102,.45),
              0 10px 35px rgba(37,211,102,.32);
          }

          70% {
            box-shadow:
              0 0 0 14px rgba(37,211,102,0),
              0 10px 35px rgba(37,211,102,.32);
          }

          100% {
            box-shadow:
              0 0 0 0 rgba(37,211,102,0),
              0 10px 35px rgba(37,211,102,.32);
          }
        }

        ::selection {
          background: #F59E0B;
          color: #0F1923;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #0F1923;
        }

        ::-webkit-scrollbar-thumb {
          background: #F59E0B;
          border-radius: 999px;
        }

        @media (max-width: 640px) {
          ::-webkit-scrollbar {
            width: 4px;
          }
        }
      `}</style>
    </div>
  );
}

