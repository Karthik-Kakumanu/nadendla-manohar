import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowRight,
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiExternalLink,
  FiGlobe,
  FiMail,
  FiMenu,
  FiMapPin,
  FiPhone,
  FiShield,
  FiUsers,
  FiX,
} from 'react-icons/fi';

const imageUrls = {
  portrait: '/images/nadendla-manohar-portrait.jpg',
  speaker: '/images/nadendla-manohar-speaker.jpg',
  publicEvent: '/images/nadendla-manohar-public-event.jpg',
  farmerMeeting: '/images/nadendla-manohar-farmer-meeting.jpg',
};

const navItems = [
  { label: 'Home', telugu: 'హోమ్', href: '#top', id: 'top' },
  { label: 'About', telugu: 'గురించి', href: '#about', id: 'about' },
  { label: 'Programs', telugu: 'కార్యక్రమాలు', href: '#programs', id: 'programs' },
  { label: 'Events', telugu: 'ఈవెంట్స్', href: '#events', id: 'events' },
  { label: 'Blog', telugu: 'బ్లాగ్', href: '#blog', id: 'blog' },
  { label: 'Contact', telugu: 'సంప్రదించండి', href: '#social', id: 'social' },
];

const languageCopy = {
  en: {
    topStrip: 'Senior Political Leader • Jana Sena Party',
    location: 'Tenali • Andhra Pradesh',
    subtitle: 'Nadendla Manohar • Minister • MLA • Former Speaker',
    badge: 'Tenali’s senior public leader',
    intro:
      'One of Andhra Pradesh’s most experienced and respected political leaders, Nadendla Manohar is known for calm leadership, administrative experience, legislative discipline, and strategic political thinking across Congress, Jana Sena, and the NDA-era government.',
    menu: 'Menu',
    close: 'Close',
    language: 'తెలుగు',
  },
  te: {
    topStrip: 'సీనియర్ రాజకీయ నాయకుడు • జనసేన పార్టీ',
    location: 'తెనాలి • ఆంధ్రప్రదేశ్',
    subtitle: 'నాదెండ్ల మనోహర్ • మంత్రి • ఎమ్మెల్యే • మాజీ స్పీకర్',
    badge: 'తెనాలి సీనియర్ ప్రజా నాయకుడు',
    intro:
      'నాదెండ్ల మనోహర్ ఆంధ్రప్రదేశ్ రాజకీయాల్లో అనుభవం, ప్రశాంత నాయకత్వం, శాసన క్రమశిక్షణ, పరిపాలనా దృష్టి మరియు వ్యూహాత్మక రాజకీయ ఆలోచనలతో గుర్తింపు పొందిన ప్రముఖ నాయకుడు.',
    menu: 'మెనూ',
    close: 'మూసివేయి',
    language: 'English',
  },
};

const typingLines = [
  'Senior Political Leader • Former Speaker • Andhra Pradesh Minister • MLA of Tenali',
  'Calm leadership. Administrative depth. Strategic public service.',
  'From tennis discipline to Assembly leadership and cabinet responsibility.',
];

const quickFacts = [
  { label: 'Born', value: '6 April 1964, Tenali' },
  { label: 'Education', value: 'B.A., Nizam College • MBA, Osmania University' },
  { label: 'Sports', value: 'National-level tennis player • 1986 National Games bronze' },
  { label: 'Legislature', value: 'Former Deputy Speaker and Speaker of AP Assembly' },
  { label: 'Party Role', value: 'Jana Sena PAC Chairman and senior strategist' },
  { label: 'Current Office', value: 'MLA, Tenali • Minister for Civil Supplies, Food & Consumer Affairs' },
];

const heroStats = [
  { value: '2004', label: 'First Tenali MLA win' },
  { value: '2011', label: 'Speaker of united AP Assembly' },
  { value: '2024', label: 'Tenali comeback victory' },
];

const storyBlocks = [
  {
    eyebrow: 'Early Life',
    title: 'A public life shaped by Tenali, Hyderabad, and political legacy',
    text: 'Nadendla Manohar was born on April 6, 1964, in Tenali, Guntur district, Andhra Pradesh. He comes from a politically influential family: his father, Nadendla Bhaskara Rao, served as Chief Minister of united Andhra Pradesh in 1984. His childhood and education were mainly in Hyderabad, where he developed a strong academic and sporting foundation before entering full-time politics.',
    icon: FiUsers,
  },
  {
    eyebrow: 'Education',
    title: 'Modern administrative thinking with a management background',
    text: 'He completed a Bachelor of Arts from Nizam College, Hyderabad, and an MBA in Marketing from Osmania University. This academic background adds to his reputation as an educated, polished, and organization-oriented leader in Andhra Pradesh politics.',
    icon: FiBookOpen,
  },
  {
    eyebrow: 'Sports',
    title: 'A national-level tennis player before politics',
    text: 'Before becoming a legislator, Manohar was known as a disciplined tennis player. He represented India in competitive tennis, participated in prestigious tournaments, and won a bronze medal at the 1986 National Games. That sporting temperament still defines his composed public style.',
    icon: FiAward,
  },
];

const milestones = [
  ['1964', 'Born in Tenali', 'Born into the Nadendla family in Guntur district, with early exposure to public life and governance.'],
  ['1986', 'National Games bronze', 'Built a disciplined pre-political identity through tennis and competitive sport.'],
  ['2004', 'First MLA victory', 'Won from Tenali as an Indian National Congress candidate and entered the Assembly.'],
  ['2009', 'Second MLA victory', 'Won Tenali again, establishing himself as a strong Guntur district political figure.'],
  ['2009–2011', 'Deputy Speaker', 'Managed Assembly proceedings with a reputation for discipline and balance.'],
  ['2011–2014', 'Speaker of AP Assembly', 'Served as the last Speaker of united Andhra Pradesh before Telangana formation.'],
  ['2014', 'Post-bifurcation setback', 'Faced the Congress decline in Andhra Pradesh and lost the Tenali election.'],
  ['2018', 'Joined Jana Sena', 'Resigned from Congress and joined Pawan Kalyan’s Jana Sena Party in October 2018.'],
  ['2019', 'Electoral defeat', 'Contested from Tenali on a Jana Sena ticket and continued party-building despite defeat.'],
  ['2024', 'Political comeback', 'Won Tenali again with a large mandate and became one of Jana Sena’s key victorious leaders.'],
  ['2024–Present', 'Cabinet Minister', 'Serving as Minister for Civil Supplies, Food and Consumer Affairs in Andhra Pradesh.'],
];

const impactCards = [
  {
    title: 'Public Distribution System reforms',
    text: 'Increased surprise inspections, stricter monitoring, and stronger action against illegal diversion of ration rice.',
  },
  {
    title: 'Farmer procurement support',
    text: 'Focused on paddy procurement, faster farmer payments, gunny bag supply during rains, and direct farmer-linked systems.',
  },
  {
    title: 'School nutrition programs',
    text: 'Promoted fine-quality rice supply for government schools and welfare hostels to improve mid-day meal standards.',
  },
  {
    title: 'Tenali civic development',
    text: 'Continues constituency-level review meetings, public grievance follow-up, welfare outreach, and civic improvement work.',
  },
];

const positions = [
  ['MLA – Tenali', '2004–2014'],
  ['Deputy Speaker, AP Legislative Assembly', '2009–2011'],
  ['Speaker, AP Legislative Assembly', '2011–2014'],
  ['Jana Sena PAC Chairman', '2018–Present'],
  ['MLA – Tenali', '2024–Present'],
  ['Minister – Civil Supplies, Food & Consumer Affairs', '2024–Present'],
];

const leadershipTraits = [
  'Calm and composed',
  'Highly educated',
  'Administrative-minded',
  'Soft-spoken',
  'Strategic thinker',
  'Disciplined leader',
  'Controversy-free public image',
  'Often described as a political gentleman',
];

const galleryItems = [
  {
    src: imageUrls.portrait,
    alt: 'Nadendla Manohar portrait as Speaker of Andhra Pradesh Assembly',
    caption: 'Speaker-era portrait',
    credit: 'Wikimedia Commons • CC BY-SA',
  },
  {
    src: imageUrls.speaker,
    alt: 'Nadendla Manohar official speaker image',
    caption: 'Assembly leadership',
    credit: 'Wikimedia Commons • CC BY-SA',
  },
  {
    src: imageUrls.publicEvent,
    alt: 'Nadendla Manohar lighting a ceremonial lamp at a public event',
    caption: 'Public event in Tenali',
    credit: 'Wikimedia Commons • Government media',
  },
  {
    src: imageUrls.farmerMeeting,
    alt: 'Nadendla Manohar in a discussion on farmer issues',
    caption: 'Farmer issue discussion',
    credit: 'Wikimedia Commons • CC BY-SA',
  },
];

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/nadendlamanoharofficial/' },
  { label: 'X / Twitter', href: 'https://x.com/mnadendla' },
  { label: 'Facebook', href: 'https://www.facebook.com/search/top?q=nadendla%20manohar' },
];

const categorySections = [
  {
    id: 'programs',
    eyebrow: 'Programs',
    title: 'Public welfare and governance programs',
    description:
      'Key program areas connected to his current ministerial and constituency work.',
    items: [
      'Public Distribution System monitoring and transparency',
      'Fine-quality rice supply for government schools and welfare hostels',
      'Paddy procurement support and faster farmer payment systems',
      'Tenali civic grievance collection and constituency development reviews',
    ],
  },
  {
    id: 'events',
    eyebrow: 'Events',
    title: 'Public meetings and review activities',
    description:
      'Important public-facing activities across Tenali, civil supplies reviews, and governance outreach.',
    items: [
      'Ward-level inspections and civic issue reviews in Tenali',
      'Civil Supplies Department field inspections and ration supply checks',
      'Farmer welfare meetings focused on procurement and supply-chain support',
      'Alliance and Jana Sena coordination meetings with senior leadership',
    ],
  },
  {
    id: 'blog',
    eyebrow: 'Blog',
    title: 'Leadership notes and profile stories',
    description:
      'Editorial-style content areas that can become full blog posts as the website grows.',
    items: [
      'From tennis discipline to legislative leadership',
      'The final Speaker of united Andhra Pradesh',
      'Why the 2024 Tenali victory became a major political comeback',
      'Civil supplies reform: transparency, enforcement, and farmer support',
    ],
  },
];

const contactCards = [
  {
    label: 'Constituency',
    title: 'Tenali, Andhra Pradesh',
    text: 'For constituency development updates, public meetings, and local grievance follow-up.',
    icon: FiMapPin,
  },
  {
    label: 'Public Grievance',
    title: 'Civil supplies and welfare issues',
    text: 'Use official government channels for ration, PDS, procurement, and welfare-service concerns.',
    icon: FiPhone,
  },
  {
    label: 'Media / Public Office',
    title: 'Official communication only',
    text: 'For public requests, use verified social profiles or official constituency/government office routes.',
    icon: FiMail,
  },
];

const profileDataHighlights = [
  {
    label: 'Current Identity',
    note: 'Senior Political Leader • Former Speaker • Andhra Pradesh Minister • MLA of Tenali',
  },
  {
    label: 'Education & Sports',
    note: 'B.A. from Nizam College, MBA in Marketing from Osmania University, and bronze medallist at the 1986 National Games.',
  },
  {
    label: 'Legislative Record',
    note: 'MLA from Tenali from 2004 to 2014, Deputy Speaker from 2009 to 2011, and Speaker from 2011 to 2014.',
  },
  {
    label: '2024–Present',
    note: 'Returned as Tenali MLA in 2024 and serves as Minister for Civil Supplies, Food and Consumer Affairs.',
  },
];

function useCyclingText(items: string[], intervalMs = 3200) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % items.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs, items.length]);

  return items[index];
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-xs font-black uppercase tracking-[0.42em] text-[#E62715]">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-bold uppercase tracking-tight text-[#000000] md:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-sm font-medium leading-7 text-[#000000]/70 md:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function SmartImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex items-center justify-center bg-[#000000] text-center text-sm font-black uppercase tracking-[0.26em] text-[#FFFFFF] ${className ?? ''}`}
      >
        Nadendla Manohar
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#000000]/5 ${className ?? ''}`}>
      {!isLoaded ? (
        <div className="absolute inset-0 animate-pulse bg-[linear-gradient(90deg,rgba(0,0,0,0.06),rgba(230,39,21,0.1),rgba(0,0,0,0.06))]" />
      ) : null}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover object-top transition-all duration-700 ${
          isLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'
        }`}
      />
    </div>
  );
}

function App() {
  const activeLine = useCyclingText(typingLines);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [language, setLanguage] = useState<'en' | 'te'>('en');
  const [activeSection, setActiveSection] = useState('top');
  const copy = languageCopy[language];

  useEffect(() => {
    let lenis: { raf: (time: number) => void; destroy: () => void } | null = null;
    let frame = 0;
    let isMounted = true;
    const raf = (time: number) => {
      lenis?.raf(time);
      frame = window.requestAnimationFrame(raf);
    };

    Promise.all([import('lenis'), import('gsap')]).then(([lenisModule, gsapModule]) => {
      if (!isMounted) return;

      const Lenis = lenisModule.default;
      lenis = new Lenis({ smoothWheel: true, lerp: 0.1 });
      frame = window.requestAnimationFrame(raf);

      gsapModule.default.fromTo(
        '.js-hero-animate',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: 'power3.out' },
      );
    });

    return () => {
      isMounted = false;
      window.cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    );

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FFFFFF] text-[#000000]">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute left-[-8rem] top-[-8rem] h-[30rem] w-[30rem] rounded-full bg-[#E62715]/10 blur-3xl" />
        <div className="absolute right-[-10rem] top-[24rem] h-[34rem] w-[34rem] rounded-full bg-[#FFFFFF]/20 blur-3xl" />
      </div>

      <header className="sticky top-0 z-40">
        <div className="bg-[#E62715] px-5 py-2 text-[#FFFFFF] md:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 text-[10px] font-black uppercase tracking-[0.28em]">
            <p>{copy.topStrip}</p>
            <div className="hidden items-center gap-3 md:flex">
              <span>{copy.location.split(' • ')[0]}</span>
              <span className="h-2 w-2 rounded-full bg-[#FFFFFF]" />
              <span>{copy.location.split(' • ')[1]}</span>
            </div>
          </div>
        </div>

        <div className="border-b border-[#000000]/10 bg-[#FFFFFF] shadow-[0_10px_34px_rgba(0,0,0,0.08)]">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-6 md:px-8">
            <a href="#top" className="group flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#000000] bg-[#E62715] font-black text-[#FFFFFF] shadow-[0_10px_30px_rgba(230,39,21,0.25)]">
                NM
              </div>
              <div>
                <p className="text-3xl font-black tracking-tight text-[#E62715] md:text-4xl">
                  నాదెండ్ల మనోహర్
                </p>
                <p className="mt-1 hidden text-[11px] font-black uppercase tracking-[0.28em] text-[#000000]/60 sm:block">
                  {copy.subtitle}
                </p>
              </div>
            </a>

            <nav className="hidden items-center gap-8 text-sm font-black text-[#000000] xl:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`group relative py-2 transition-colors hover:text-[#E62715] ${
                    activeSection === item.id ? 'text-[#E62715]' : ''
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {language === 'en' ? item.label : item.telugu}
                  </span>
                  <span
                    className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[#E62715] transition-transform duration-300 group-hover:scale-x-100 ${
                      activeSection === item.id ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setLanguage((current) => (current === 'en' ? 'te' : 'en'))}
                className="hidden rounded-full border-2 border-[#000000] bg-[#FFFFFF] px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#000000] transition-colors hover:bg-[#000000] hover:text-[#FFFFFF] sm:inline-flex"
                aria-label="Toggle Telugu and English content"
              >
                <span className="inline-flex items-center gap-2">
                  <FiGlobe />
                  {copy.language}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsMenuOpen((current) => !current)}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#000000] bg-[#000000] text-[#FFFFFF] xl:hidden"
                aria-label={isMenuOpen ? copy.close : copy.menu}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <FiX /> : <FiMenu />}
              </button>
            </div>
          </div>

          {isMenuOpen ? (
            <div className="border-t border-[#000000]/10 px-5 py-5 xl:hidden">
              <div className="mx-auto grid max-w-7xl gap-3">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`rounded-[1rem] border-2 border-[#000000] px-4 py-3 text-sm font-black uppercase tracking-[0.18em] ${
                      activeSection === item.id
                        ? 'bg-[#E62715] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] text-[#000000]'
                    }`}
                  >
                    {language === 'en' ? item.label : item.telugu}
                  </a>
                ))}

                <button
                  type="button"
                  onClick={() => setLanguage((current) => (current === 'en' ? 'te' : 'en'))}
                  className="rounded-[1rem] border-2 border-[#000000] bg-[#000000] px-4 py-3 text-sm font-black uppercase tracking-[0.18em] text-[#FFFFFF]"
                >
                  <span className="inline-flex items-center gap-2">
                    <FiGlobe />
                    {copy.language}
                  </span>
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </header>

      <main className="relative z-10">
        <section id="top" className="relative overflow-hidden bg-[linear-gradient(120deg,#000000_0%,#E62715_24%,#E62715_58%,#E62715_100%)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.36),transparent_27%),radial-gradient(circle_at_80%_12%,rgba(255,255,255,0.16),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.08),rgba(0,0,0,0.12))]" />

          <div className="mx-auto grid min-h-[90vh] max-w-7xl items-center gap-10 px-5 py-12 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 max-w-3xl text-white"
            >
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/35 bg-white/12 px-4 py-2 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-white" />
                <span className="text-[11px] font-black uppercase tracking-[0.32em]">
                  {copy.badge}
                </span>
              </div>

              <h1 className="font-display text-6xl font-bold uppercase leading-[0.88] tracking-tight md:text-8xl lg:text-[6.3rem]">
                Nadendla
                <span className="block text-white/95">Manohar</span>
              </h1>

              <div className="mt-7 max-w-3xl text-xl font-bold leading-9 md:text-2xl">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeLine}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.45 }}
                    className="inline-flex border-b-4 border-white pb-2"
                  >
                    {activeLine}
                  </motion.p>
                </AnimatePresence>
              </div>

              <p className="mt-7 max-w-2xl text-base font-medium leading-8 text-white/92 md:text-lg">
                {copy.intro}
              </p>

              <div className="js-hero-animate mt-8 flex flex-wrap gap-4">
                {[
                  ['Explore Biography', '#about'],
                  ['View Timeline', '#journey'],
                  ['Governance Work', '#governance'],
                ].map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    className="rounded-full border-2 border-white bg-[#E62715] px-6 py-3 text-xs font-black uppercase tracking-[0.28em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-black"
                  >
                    <span className="inline-flex items-center gap-2">
                      {label}
                      <FiArrowRight />
                    </span>
                  </a>
                ))}
              </div>

              <div className="js-hero-animate mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
                {heroStats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.5rem] border border-white/35 bg-white/14 p-4 backdrop-blur-md"
                  >
                    <p className="text-2xl font-black text-white">{item.value}</p>
                    <p className="mt-1 text-[10px] font-black uppercase tracking-[0.23em] text-white/78">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94, x: 24 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="relative z-10"
            >
              <div className="absolute -left-8 top-14 h-28 w-28 rounded-full bg-white/20 blur-3xl" />
              <div className="absolute -right-6 bottom-12 h-44 w-44 rounded-full bg-[#E62715]/25 blur-3xl" />

              <div className="relative overflow-hidden rounded-[2.4rem] border-[6px] border-white bg-white shadow-[0_34px_100px_rgba(0,0,0,0.24)]">
                <SmartImage
                  src={imageUrls.portrait}
                  alt="Nadendla Manohar"
                  className="h-[35rem] w-full object-cover object-top md:h-[46rem]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.18)_0%,rgba(0,0,0,0.12)_56%,rgba(230,39,21,0.18)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="max-w-[26rem] rounded-[1.4rem] border border-white/55 bg-white/92 p-5 shadow-[0_14px_40px_rgba(0,0,0,0.16)] backdrop-blur-md">
                    <p className="text-[11px] font-black uppercase tracking-[0.32em] text-[#E62715]">
                      Public-service identity
                    </p>
                    <p className="mt-2 text-sm font-semibold leading-6 text-[#000000]/80">
                      Former Speaker of united Andhra Pradesh. Jana Sena strategist.
                      Tenali MLA. Cabinet Minister.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="border-t border-white/30 bg-white/88 py-4">
            <div className="mx-auto max-w-7xl overflow-hidden px-5 md:px-8">
              <div className="animate-[marquee_24s_linear_infinite] whitespace-nowrap text-[11px] font-black uppercase tracking-[0.35em] text-[#000000]/70">
                Senior Political Leader • Former Deputy Speaker • Former Speaker • Last Speaker of united Andhra Pradesh • Jana Sena PAC Chairman • MLA of Tenali • Minister for Civil Supplies, Food and Consumer Affairs •
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
          <SectionHeading
            eyebrow="Profile"
            title="Complete biography"
            description="A polished long-form public profile covering his family background, education, tennis career, legislative journey, Jana Sena phase, 2024 comeback, and current ministerial role."
          />

          <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
            <div className="rounded-[2rem] border-2 border-[#000000] bg-white p-6 shadow-[0_20px_70px_rgba(0,0,0,0.08)] md:p-8">
              <p className="text-xs font-black uppercase tracking-[0.32em] text-[#E62715]">
                Quick facts
              </p>
              <div className="mt-6 grid gap-4">
                {quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-[1.4rem] border border-[#000000]/10 bg-[#FFFFFF] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.04)]"
                  >
                    <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#000000]/45">
                      <span className="inline-flex items-center gap-2">
                        <FiMapPin className="text-[#E62715]" />
                        {fact.label}
                      </span>
                    </p>
                    <p className="mt-2 text-sm font-bold leading-6 text-[#000000]">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6">
              {storyBlocks.map((block) => {
                const Icon = block.icon;
                return (
                  <article
                    key={block.title}
                    className="rounded-[2rem] border-2 border-[#000000] bg-[linear-gradient(180deg,rgba(230,39,21,0.05),rgba(255,255,255,1))] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.08)] md:p-8"
                  >
                    <p className="text-xs font-black uppercase tracking-[0.32em] text-[#E62715]">
                      <span className="inline-flex items-center gap-2">
                        <Icon />
                        {block.eyebrow}
                      </span>
                    </p>
                    <h3 className="mt-3 text-2xl font-black uppercase tracking-tight text-[#000000]">
                      {block.title}
                    </h3>
                    <p className="mt-4 text-base font-medium leading-8 text-[#000000]/78 md:text-lg">
                      {block.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="journey"
          className="border-y border-[#000000]/10 bg-[linear-gradient(180deg,rgba(0,0,0,0.025),rgba(255,255,255,1))] py-20"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionHeading
              eyebrow="Journey"
              title="Political rise, setback, and comeback"
              description="His public timeline includes consecutive Tenali victories, constitutional leadership, the 2014 setback, a decisive Jana Sena transition, and a 2024 return to government."
            />

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {milestones.map(([year, title, text]) => (
                <motion.article
                  key={year + title}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-[1.75rem] border-2 border-[#000000] bg-white p-6 shadow-[0_18px_55px_rgba(0,0,0,0.08)]"
                >
                  <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-[#E62715]/8 blur-2xl" />
                  <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#E62715]">
                    {year}
                  </p>
                  <h3 className="mt-3 text-xl font-black uppercase tracking-tight text-[#000000]">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-7 text-[#000000]/70">
                    {text}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="governance" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
          <SectionHeading
            eyebrow="Governance"
            title="Cabinet work and public impact"
            description="As Minister for Civil Supplies, Food and Consumer Affairs, his portfolio covers PDS, ration systems, food distribution, consumer administration, and farmer procurement support."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {impactCards.map((item) => (
              <article
                key={item.title}
                className="rounded-[1.75rem] border-2 border-[#000000] bg-[linear-gradient(135deg,rgba(230,39,21,0.055),rgba(255,255,255,1))] p-6 shadow-[0_18px_55px_rgba(0,0,0,0.08)]"
              >
                <h3 className="text-xl font-black uppercase tracking-tight text-[#000000]">
                  <span className="inline-flex items-center gap-2">
                    <FiShield className="text-[#E62715]" />
                    {item.title}
                  </span>
                </h3>
                <p className="mt-3 text-sm font-medium leading-7 text-[#000000]/72">
                  {item.text}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_0.85fr]">
            <div className="rounded-[2rem] border-2 border-[#000000] bg-[#000000] p-6 text-white shadow-[0_22px_70px_rgba(0,0,0,0.18)] md:p-8">
              <p className="text-xs font-black uppercase tracking-[0.32em] text-[#FFFFFF]">
                Leadership style
              </p>
              <h3 className="mt-3 font-display text-4xl font-bold uppercase md:text-5xl">
                The political gentleman identity
              </h3>
              <div className="mt-6 flex flex-wrap gap-3">
                {leadershipTraits.map((trait) => (
                  <span
                    key={trait}
                    className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white/88"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border-2 border-[#000000] bg-white p-6 shadow-[0_22px_70px_rgba(0,0,0,0.08)] md:p-8">
              <p className="text-xs font-black uppercase tracking-[0.32em] text-[#E62715]">
                Personal life
              </p>
              <div className="mt-5 space-y-4 text-sm font-semibold leading-7 text-[#000000]/75">
                <p>Father: Nadendla Bhaskara Rao, former Chief Minister of united Andhra Pradesh.</p>
                <p>Wife: Dr. Manoharam.</p>
                <p>Children: Two.</p>
                <p>Public image: relatively private personal life and no criminal cases declared in election affidavits.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[#000000]/10 bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionHeading
              eyebrow="Positions"
              title="Important offices held"
              description="A concise record of elected, constitutional, party, and ministerial responsibilities."
            />

            <div className="overflow-hidden rounded-[2rem] border-2 border-[#000000] bg-white shadow-[0_20px_70px_rgba(0,0,0,0.08)]">
              {positions.map(([position, years], index) => (
                <div
                  key={position}
                  className={`grid gap-3 p-5 md:grid-cols-[1fr_14rem] md:items-center md:p-6 ${
                    index !== positions.length - 1 ? 'border-b border-[#000000]/10' : ''
                  }`}
                >
                  <p className="text-lg font-black uppercase tracking-tight text-[#000000]">
                    <span className="inline-flex items-center gap-3">
                      <FiBriefcase className="text-[#E62715]" />
                      {position}
                    </span>
                  </p>
                  <p className="text-sm font-black uppercase tracking-[0.25em] text-[#E62715]">
                    {years}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {categorySections.map((section, sectionIndex) => (
          <section
            key={section.id}
            id={section.id}
            className={`py-20 ${
              sectionIndex % 2 === 0
                ? 'bg-[linear-gradient(180deg,rgba(230,39,21,0.035),rgba(255,255,255,1))]'
                : 'bg-[#FFFFFF]'
            }`}
          >
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <SectionHeading
                eyebrow={section.eyebrow}
                title={section.title}
                description={section.description}
              />

              <div className="grid gap-5 md:grid-cols-2">
                {section.items.map((item, index) => (
                  <motion.article
                    key={item}
                    whileHover={{ y: -5 }}
                    className="group rounded-[1.75rem] border-2 border-[#000000] bg-[#FFFFFF] p-6 shadow-[0_18px_55px_rgba(0,0,0,0.08)]"
                  >
                    <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#E62715]">
                      {section.eyebrow} {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-4 text-2xl font-black uppercase tracking-tight text-[#000000]">
                      {item}
                    </h3>
                    <div className="mt-5 h-1 w-16 bg-[#E62715] transition-all duration-300 group-hover:w-28" />
                  </motion.article>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section id="gallery" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
          <SectionHeading
            eyebrow="Media"
            title="Premium image gallery"
            description="Collected from public internet sources with open-license Wikimedia imagery where available, styled as a clean leadership archive rather than a random photo dump."
          />

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {galleryItems.map((item) => (
              <motion.article
                key={item.caption}
                whileHover={{ y: -6 }}
                className="group overflow-hidden rounded-[2rem] border-2 border-[#000000] bg-white shadow-[0_20px_70px_rgba(0,0,0,0.08)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <SmartImage
                    src={item.src}
                    alt={item.alt}
                    className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0)_50%,rgba(0,0,0,0.68)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-xl font-black uppercase tracking-tight text-white">
                      {item.caption}
                    </p>
                    <p className="mt-2 text-[10px] font-black uppercase tracking-[0.24em] text-white/72">
                      {item.credit}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="social" className="border-y border-[#000000]/10 bg-[linear-gradient(180deg,rgba(230,39,21,0.035),rgba(255,255,255,1))] py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionHeading
              eyebrow="Social"
              title="Contact and public profiles"
              description="A clearer contact area for constituency context, official communication routes, social profiles, and key biography data."
            />

            <div className="grid gap-5 lg:grid-cols-3">
              {contactCards.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.label}
                    className="rounded-[1.75rem] border-2 border-[#000000] bg-[#FFFFFF] p-6 shadow-[0_18px_55px_rgba(0,0,0,0.08)]"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#000000] bg-[#E62715] text-[#FFFFFF]">
                      <Icon />
                    </div>
                    <p className="mt-5 text-[11px] font-black uppercase tracking-[0.3em] text-[#E62715]">
                      {item.label}
                    </p>
                    <h3 className="mt-3 text-2xl font-black uppercase tracking-tight text-[#000000]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm font-semibold leading-7 text-[#000000]/70">
                      {item.text}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-[1.75rem] border-2 border-[#000000] bg-[#000000] p-6 text-white shadow-[0_18px_55px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <p className="text-xs font-black uppercase tracking-[0.3em] text-[#FFFFFF]">
                    Official / Public
                  </p>
                  <p className="mt-4 text-2xl font-black uppercase tracking-tight">
                    <span className="inline-flex items-center gap-3">
                      {item.label}
                      <FiExternalLink className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </p>
                </a>
              ))}
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              {profileDataHighlights.map((item) => (
                <article
                  key={item.label}
                  className="rounded-[1.75rem] border-2 border-[#000000] bg-white p-6 shadow-[0_18px_55px_rgba(0,0,0,0.08)]"
                >
                  <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#E62715]">
                    {item.label}
                  </p>
                  <p className="mt-3 text-xl font-black uppercase tracking-tight text-[#000000]">
                    {item.note}
                  </p>
                </article>
              ))}
            </div>

            <footer className="mt-12 rounded-[2rem] border-2 border-[#000000] bg-[#000000] p-8 text-white shadow-[0_24px_70px_rgba(0,0,0,0.18)]">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.32em] text-[#FFFFFF]">
                    Nadendla Manohar
                  </p>
                  <p className="mt-4 max-w-2xl text-2xl font-bold leading-[1.4] md:text-3xl">
                    A senior leader from Tenali whose career connects sport, scholarship,
                    constitutional leadership, party strategy, and cabinet governance.
                  </p>
                </div>
                <div className="space-y-4 text-sm font-medium leading-7 text-white/80">
                  <p>Identity: former Speaker of united Andhra Pradesh and current Tenali MLA.</p>
                  <p>Portfolio: Civil Supplies, Food and Consumer Affairs.</p>
                  <p>Focus: PDS transparency, farmer procurement, public welfare, and constituency development.</p>
                </div>
              </div>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

