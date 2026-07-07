// ============================================================================
// SITE CONFIG
// General site-wide settings: nav links, SEO defaults, hero media, CTAs.
// Edit anything here and it updates across the whole site automatically.
// ============================================================================

const siteConfig = {
  siteName: "ASTRA Creative",
  seoTitle: "ASTRA Creative — The New Age of Advertising",
  seoDescription:
    "AI-powered commercials, UGC ads, branding and immersive digital experiences for ambitious brands.",

  // Main navigation shown in the Navbar. "href" should match a section id.
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#projects" },
    { label: "Process", href: "#process" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ],

  nav: {
    ctaLabel: "Start a Project",
    ctaHref: "#contact",
  },

  // -------------------------------------------------------------------------
  // HERO SECTION
  // videoUrl can be a local file (place it in /public/videos) or a remote mp4/webm.
  // Leave videoUrl empty ("") to fall back to the gradient/particle background only.
  // -------------------------------------------------------------------------
  hero: {
    eyebrow: "AI-Powered Creative Studio",
    heading: "The Future of Advertising Starts Here",
    highlightWord: "Advertising", // this word in the heading gets the gold gradient
    subheading:
      "We create AI-powered commercials, UGC advertisements, cinematic visuals, branding, and immersive digital experiences that help ambitious brands captivate audiences, build trust, and accelerate growth.",
    primaryButton: { label: "Start Creating", href: "#contact" },
    secondaryButton: { label: "View Our Portfolio", href: "#projects" },
    videoUrl: "",
    posterImage: "",
  },

  // -------------------------------------------------------------------------
  // VIDEO SHOWCASE SECTION
  // Add/remove entries freely -- the section maps over this array.
  // -------------------------------------------------------------------------
  videoShowcase: {
    eyebrow: "Showreel",
    heading: "See the Work in Motion",
    description:
      "A glimpse into the cinematic commercials and AI-produced campaigns we've crafted for brands around the world.",
    videos: [
      {
        id: "reel-01",
        title: "Brand Showreel 2026",
        thumbnail: "",
        videoUrl: "",
      },
      {
        id: "reel-02",
        title: "Luxury Product Campaign",
        thumbnail: "",
        videoUrl: "",
      },
      {
        id: "reel-03",
        title: "AI UGC Ad Series",
        thumbnail: "",
        videoUrl: "",
      },
    ],
  },

  contact: {
    eyebrow: "Get In Touch",
    heading: "Let's Build Something Extraordinary",
    description:
      "Tell us about your brand and what you're looking to create. We typically respond within one business day.",
    email: "hello@astracreative.com",
    phone: "+91 90000 00000",
    address: "Hyderabad, Telangana, India",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243951.5!2d78.24323!3d17.412281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392a1eb43!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000",
  },

  footer: {
    tagline: "The New Age of Advertising.",
    copyrightName: "ASTRA Creative",
  },
};

export default siteConfig;
