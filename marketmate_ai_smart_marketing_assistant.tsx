import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard,
  Store,
  Package,
  Sparkles,
  CalendarRange,
  Users,
  Tag,
  BarChart3,
  Compass,
  Copy,
  Check,
  Plus,
  Pencil,
  Trash2,
  ArrowUpRight,
  TrendingUp,
  RefreshCw,
  CheckCircle2,
  MapPin,
  Menu,
  X,
  Sliders,
  Bookmark,
  BookmarkCheck,
  KeyRound,
  AlertTriangle,
  Lightbulb,
  RotateCcw,
  Globe,
  ExternalLink
} from 'lucide-react';

// ============================================================================
// STORAGE KEYS & PHOTOGRAPHY LIBRARY (WITH SAFE FALLBACKS)
// ============================================================================
const STORAGE_KEYS = {
  PROFILE: 'marketmate_ai_profile_v3',
  PRODUCTS: 'marketmate_ai_products_v3',
  CAMPAIGNS: 'marketmate_ai_campaigns_v3',
  DRAFTS: 'marketmate_ai_drafts_v3',
  SEGMENTS: 'marketmate_ai_segments_v3',
  ANALYTICS: 'marketmate_ai_analytics_v3',
  API_KEY: 'marketmate_ai_gemini_key_v2'
};

const PHOTO_LIBRARY = {
  cafeHero:
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=80',
  coffeePour:
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80',
  bakeryPastry:
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80',
  boutiqueShop:
    'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1000&q=80',
  salonSpa:
    'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=80',
  artisanCraft:
    'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80',
  diningTable:
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80'
};

// Safe editorial image component that renders an attractive botanical fallback if an image fails
function SafeEditorialImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'MarketMate Studio'
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`bg-gradient-to-br from-[#132A1E] via-[#1B4332] to-[#4A7C59] flex flex-col items-center justify-center text-[#E8F3EC] p-4 select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-6 h-6 text-[#B7E4C7] mb-1.5" />
        <span className="text-xs font-semibold tracking-wide text-center">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

// ============================================================================
// DEFAULT SEED DATA (CLEARLY LABELLED AS DEMO DATA)
// ============================================================================
const DEFAULT_PROFILE = {
  businessName: 'Verdant Roast & Crumb',
  category: 'Cafés & Restaurants',
  location: 'Indiranagar, Bengaluru',
  description:
    'A warm, sunlit neighborhood café and micro-bakery serving single-estate coffees, slow-fermented sourdough bakes, and seasonal plates for morning regulars and afternoon guests.',
  productsSummary:
    'Specialty coffees, 36-hour sourdough bakes, seasonal brunch plates, and celebration pastry boxes.',
  targetCustomers:
    'Neighborhood professionals, remote creatives, coffee & bakery lovers, and local families within 5 km',
  socialHandles: '@verdant.blr • Instagram, Facebook & WhatsApp Business',
  marketingGoals:
    'Grow weekday afternoon visits, increase repeat loyalty members, and boost weekend pre-orders',
  businessSize: 'Small Business (8–15 team members)'
};

const DEFAULT_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Estate Cold Brew & Almond Croissant Duo',
    description:
      'Slow-steeped Chikmagalur cold brew paired with a crisp, buttery almond croissant baked fresh each morning.',
    price: 340,
    category: 'Coffee & Bakery Combos',
    imageUrl: PHOTO_LIBRARY.coffeePour,
    isDemo: true
  },
  {
    id: 'prod-2',
    name: 'Country Sourdough & Cultured Herb Butter',
    description:
      'Naturally leavened crusty country sourdough loaf accompanied by whipped rosemary and sea-salt butter.',
    price: 290,
    category: 'Artisanal Bakery',
    imageUrl: PHOTO_LIBRARY.bakeryPastry,
    isDemo: true
  },
  {
    id: 'prod-3',
    name: 'Botanical Harvest Brunch Plate',
    description:
      'Sourdough toast topped with smashed avocado, roasted heirloom tomatoes, greens, and citrus vinaigrette.',
    price: 460,
    category: 'Brunch & Dining',
    imageUrl: PHOTO_LIBRARY.diningTable,
    isDemo: true
  },
  {
    id: 'prod-4',
    name: 'Artisan Tasting & Gifting Box (6 pcs)',
    description:
      'Curated assortment of cardamom brioche knots, dark cacao truffles, and pistachio financiers.',
    price: 890,
    category: 'Gifting & Bundles',
    imageUrl: PHOTO_LIBRARY.artisanCraft,
    isDemo: true
  }
];

const DEFAULT_CAMPAIGNS = [
  {
    id: 'camp-1',
    name: 'Morning Brew & Bake Walk-In Push',
    productName: 'Estate Cold Brew & Almond Croissant Duo',
    objective: 'New Customer Acquisition',
    targetAudience: '24–36 yr commuters & remote workers near Indiranagar',
    platform: 'Instagram',
    startDate: '2026-12-01',
    endDate: '2026-12-20',
    budget: 4500,
    status: 'Active',
    isDemo: true
  },
  {
    id: 'camp-2',
    name: 'Friday Sourdough Regulars Pre-Order',
    productName: 'Country Sourdough & Cultured Herb Butter',
    objective: 'Customer Retention',
    targetAudience: 'Repeat neighborhood customers & weekend home hosts',
    platform: 'WhatsApp',
    startDate: '2026-12-04',
    endDate: '2026-12-27',
    budget: 1200,
    status: 'Active',
    isDemo: true
  },
  {
    id: 'camp-3',
    name: 'Holiday Gifting Box Pre-Booking Drive',
    productName: 'Artisan Tasting & Gifting Box (6 pcs)',
    objective: 'Festive Promotion',
    targetAudience: 'Local families & festive gift buyers',
    platform: 'Facebook',
    startDate: '2026-12-10',
    endDate: '2026-12-31',
    budget: 6000,
    status: 'Draft',
    isDemo: true
  }
];

const DEFAULT_ANALYTICS = [
  {
    id: 'ana-1',
    campaignName: 'Morning Brew & Bake Walk-In Push',
    objective: 'New Customer Acquisition',
    reach: 16400,
    impressions: 24800,
    engagementRate: 5.4,
    clicks: 820,
    enquiries: 112,
    customerVisits: 168,
    isDemo: true
  },
  {
    id: 'ana-2',
    campaignName: 'Friday Sourdough Regulars Pre-Order',
    objective: 'Customer Retention',
    reach: 2650,
    impressions: 3420,
    engagementRate: 14.8,
    clicks: 590,
    enquiries: 145,
    customerVisits: 132,
    isDemo: true
  },
  {
    id: 'ana-3',
    campaignName: 'Mid-Afternoon Café Calm & Sip',
    objective: 'Weekend / Off-Peak Promotion',
    reach: 9200,
    impressions: 12900,
    engagementRate: 2.1,
    clicks: 185,
    enquiries: 24,
    customerVisits: 31,
    isDemo: true
  }
];

const DEFAULT_SEGMENTS = [
  {
    id: 'seg-1',
    name: 'Morning Commuters & Fast-Start Regulars',
    categoryFocus: 'Cafés, Bakeries & Food Businesses',
    ageGroup: '24–36 years',
    location: 'Within 3.5 km radius & daily transit routes',
    interests: 'Specialty coffee, fresh bakes, clean ingredients, podcasts',
    buyingBehaviour: 'Visits 3–4x weekly before 10:30 AM; values speed and consistency',
    productPreferences: 'Morning combos, quick pickup items, pre-ordered staples',
    marketingGoal: 'Convert first-time morning visitors into weekly regulars',
    description:
      'Busy professionals and commuters looking for a reliable, welcoming start to their day with dependable quality and smooth service.',
    needs: 'Fast fulfillment, clear pricing, consistent quality, and convenient location access.',
    platforms: ['Instagram Reels & Stories', 'WhatsApp Quick Updates', 'Google Business Profile'],
    contentIdeas:
      'Short morning pour & warm bake reels, quick order reminders, and weekday morning combo highlights.',
    attractionTactics:
      'Run a weekday morning window offer and a repeat-visit loyalty perk.',
    photo: PHOTO_LIBRARY.coffeePour,
    isCustom: false
  },
  {
    id: 'seg-2',
    name: 'Weekend Lifestyle, Boutique & Experience Seekers',
    categoryFocus: 'Boutiques, Retail, Salons & Home Studios',
    ageGroup: '26–45 years',
    location: 'Neighborhood & nearby urban districts',
    interests: 'Aesthetic spaces, handcrafted goods, personal care, gifting, weekend outings',
    buyingBehaviour: 'Discovers visually on social feeds; shops for weekends, events, or self-care',
    productPreferences: 'Curated bundles, signature hero items, gift-ready options',
    marketingGoal: 'Increase weekend store/booking traffic and average order value',
    description:
      'Experience-focused customers who value thoughtful craftsmanship, warm atmosphere, and curated recommendations.',
    needs: 'Clear details, visual authenticity, easy booking/ordering, and personal guidance.',
    platforms: ['Instagram Posts & Reels', 'WhatsApp Catalog', 'Local Community Groups'],
    contentIdeas:
      'Behind-the-scenes making stories, styling/pairing guides, and limited weekend batch drops.',
    attractionTactics:
      'Introduce curated weekend bundles, early VIP updates, and customer highlights.',
    photo: PHOTO_LIBRARY.boutiqueShop,
    isCustom: false
  },
  {
    id: 'seg-3',
    name: 'Neighborhood Families & Celebration Planners',
    categoryFocus: 'All Small Businesses & Local Services',
    ageGroup: '32–55 years',
    location: 'Immediate local residential wards',
    interests: 'Family gatherings, festivals, trustworthy local vendors, multi-item value',
    buyingBehaviour: 'Plans ahead for celebrations and monthly restocks; looks for clear value',
    productPreferences: 'Family platters, multipacks, service packages, festive hampers',
    marketingGoal: 'Build high-trust repeat households and local referrals',
    description:
      'Local households who prioritize trust, hygiene/quality standards, and clear value when buying for family or hosting.',
    needs: 'Transparent pricing, reliable availability, group/family choices, and helpful support.',
    platforms: ['WhatsApp Broadcast', 'Facebook Local', 'Google Maps Reviews'],
    contentIdeas:
      'Festive pre-order guides, family bundle spotlights, and authentic neighborhood stories.',
    attractionTactics:
      'Offer referral rewards for bringing a friend and early pre-booking for festive/weekend packs.',
    photo: PHOTO_LIBRARY.diningTable,
    isCustom: false
  }
];

const DEFAULT_DRAFTS = [
  {
    id: 'draft-1',
    title: 'Morning Brew & Croissant — Instagram Post',
    productName: 'Estate Cold Brew & Almond Croissant Duo',
    platform: 'Instagram',
    contentType: 'Promotional Post',
    tone: 'Friendly',
    audience: 'Morning commuters & local coffee lovers',
    objective: 'Increase morning walk-ins',
    hook: 'Crisp cold brew + warm flaky croissant before 10 AM = a calmer morning.',
    body: 'Start your day at Verdant Roast & Crumb in Indiranagar with our Estate Cold Brew & Almond Croissant Duo (₹340). Baked fresh each morning so you can slow down or grab and go.',
    cta: 'Drop in before 11 AM or message us on WhatsApp to reserve your morning duo.',
    hashtags: '#IndiranagarCafe #SpecialtyCoffee #ArtisanBakery #SlowMornings #SupportLocal',
    isDemo: true,
    createdAt: 'Demo Draft'
  }
];

// ============================================================================
// GEMINI API HELPER (USER-SUPPLIED KEY ONLY + CLEARLY LABELLED DEMO FALLBACK)
// ============================================================================
async function generateWithGeminiOrDemo({ apiKey, prompt, systemInstruction, responseSchema, demoBuilder }) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    return {
      data: demoBuilder(),
      mode: 'demo',
      note: 'Simulated AI Demo (Add a Gemini API key in AI Settings for live Gemini output)'
    };
  }

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(cleanKey)}`;
    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      ...(systemInstruction && {
        systemInstruction: { parts: [{ text: systemInstruction }] }
      }),
      ...(responseSchema && {
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema
        }
      })
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      throw new Error(`Gemini API returned status ${res.status}`);
    }

    const json = await res.json();
    const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      throw new Error('Empty response received from Gemini API');
    }

    const parsed = responseSchema ? JSON.parse(rawText) : rawText;
    return {
      data: parsed,
      mode: 'live',
      note: 'Generated live via Gemini API'
    };
  } catch (err) {
    return {
      data: demoBuilder(),
      mode: 'demo',
      note: `Simulated AI Demo fallback (${err.message})`
    };
  }
}

// ============================================================================
// CAMPAIGN PERFORMANCE IMPROVEMENT ENGINE
// ============================================================================
function analyzeCampaignResults(entry) {
  const reach = Math.max(Number(entry.reach) || 0, 1);
  const engagement = Number(entry.engagementRate) || 0;
  const clicks = Number(entry.clicks) || 0;
  const enquiries = Number(entry.enquiries) || 0;
  const visits = Number(entry.customerVisits) || 0;

  const ctr = (clicks / reach) * 100;
  const outcomes = enquiries + visits;
  const conversionRate = clicks > 0 ? (outcomes / clicks) * 100 : 0;
  const suggestions = [];

  if (engagement < 3.0) {
    suggestions.push({
      area: 'Improve Opening Line & Product Photography',
      priority: 'High Priority',
      recommendation:
        'Rewrite the opening hook to lead with a clear customer benefit or curiosity trigger, and pair it with brighter, close-up product photography showing texture and context.',
      why: `Engagement is ${engagement.toFixed(1)}% (below a ~3.5% healthy benchmark). A sharper hook and more inviting visual stop scrolling and boost saves and shares.`
    });
  } else {
    suggestions.push({
      area: 'Replicate High-Engagement Creative Pattern',
      priority: 'Scale Opportunity',
      recommendation:
        'Keep the visual framing and hook structure that drove strong engagement, and produce two follow-up posts highlighting complementary catalog items.',
      why: `At ${engagement.toFixed(1)}% engagement, your audience already responds well to this creative format—reusing what works saves effort and sustains momentum.`
    });
  }

  if (ctr < 2.2) {
    suggestions.push({
      area: 'Add a Clearer Call to Action (CTA)',
      priority: 'High Priority',
      recommendation:
        'Replace generic sign-offs with one specific action—such as replying on WhatsApp, claiming a named perk, or tapping to book/visit before a clear deadline.',
      why: `Click-through rate is ${ctr.toFixed(2)}%. Viewers need an unmistakable, low-effort next step to move from passive viewing to clicking.`
    });
  }

  if (clicks > 0 && conversionRate < 12) {
    suggestions.push({
      area: 'Refine Target Customer Segment & Offer Fit',
      priority: 'Medium Priority',
      recommendation:
        'Narrow audience targeting to the customer group most suited to your price point and location, and ensure the post promise matches the offer or enquiry experience.',
      why: `Out of ${clicks} clicks, ${outcomes} resulted in enquiries or visits (${conversionRate.toFixed(1)}%). Better segment alignment attracts higher-intent local buyers.`
    });
  }

  suggestions.push({
    area: 'Adjust Posting Time & Test Another Platform',
    priority: 'Optimization',
    recommendation:
      'Test publishing 60–90 minutes before peak customer decision moments (morning commute, midday/afternoon break, or evening wind-down) and cross-test WhatsApp, Instagram, Facebook, or local listings.',
    why: 'Timing posts right before active buying windows and testing secondary channels helps reach local buyers when they are ready to act.'
  });

  suggestions.push({
    area: 'Test a Different Promotional Offer',
    priority: 'Experiment',
    recommendation:
      'Compare a clear value bundle or first-visit welcome perk against a percentage discount to see which drives stronger enquiries and visits.',
    why: 'Different customer groups respond to different incentives—testing offer formats reveals what converts best without eroding margins.'
  });

  return {
    ctr: ctr.toFixed(2),
    conversionRate: conversionRate.toFixed(1),
    totalOutcomes: outcomes,
    suggestions
  };
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  const [activeNav, setActiveNav] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [apiModalOpen, setApiModalOpen] = useState(false);

  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
      return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      return saved ? JSON.parse(saved) : DEFAULT_PRODUCTS;
    } catch {
      return DEFAULT_PRODUCTS;
    }
  });

  const [campaigns, setCampaigns] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CAMPAIGNS);
      return saved ? JSON.parse(saved) : DEFAULT_CAMPAIGNS;
    } catch {
      return DEFAULT_CAMPAIGNS;
    }
  });

  const [drafts, setDrafts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.DRAFTS);
      return saved ? JSON.parse(saved) : DEFAULT_DRAFTS;
    } catch {
      return DEFAULT_DRAFTS;
    }
  });

  const [segments, setSegments] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SEGMENTS);
      return saved ? JSON.parse(saved) : DEFAULT_SEGMENTS;
    } catch {
      return DEFAULT_SEGMENTS;
    }
  });

  const [analyticsEntries, setAnalyticsEntries] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ANALYTICS);
      return saved ? JSON.parse(saved) : DEFAULT_ANALYTICS;
    } catch {
      return DEFAULT_ANALYTICS;
    }
  });

  const [geminiApiKey, setGeminiApiKey] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.API_KEY) || '';
    } catch {
      return '';
    }
  });

  const [keyInput, setKeyInput] = useState(geminiApiKey);
  const [prefillCampaign, setPrefillCampaign] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch {}
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch {}
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CAMPAIGNS, JSON.stringify(campaigns));
    } catch {}
  }, [campaigns]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.DRAFTS, JSON.stringify(drafts));
    } catch {}
  }, [drafts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SEGMENTS, JSON.stringify(segments));
    } catch {}
  }, [segments]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ANALYTICS, JSON.stringify(analyticsEntries));
    } catch {}
  }, [analyticsEntries]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.API_KEY, geminiApiKey);
    } catch {}
  }, [geminiApiKey]);

  const notify = (message) => {
    setToast({ message, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'Business Profile', icon: Store },
    { id: 'products', label: 'Products & Services', icon: Package },
    { id: 'content', label: 'AI Content Studio', icon: Sparkles },
    { id: 'campaigns', label: 'Campaign Planner', icon: CalendarRange },
    { id: 'insights', label: 'Customer Insights', icon: Users },
    { id: 'offers', label: 'Smart Offers', icon: Tag },
    { id: 'analytics', label: 'Marketing Analytics', icon: BarChart3 },
    { id: 'advisor', label: 'AI Growth Advisor', icon: Compass }
  ];

  const handleUseCampaignIdea = (idea) => {
    setPrefillCampaign(idea);
    setActiveNav('campaigns');
    notify(`Loaded "${idea.name}" into Campaign Planner`);
  };

  const handleSaveApiKey = (e) => {
    e.preventDefault();
    setGeminiApiKey(keyInput.trim());
    setApiModalOpen(false);
    notify(
      keyInput.trim()
        ? 'Gemini API key saved locally in browser storage'
        : 'Using Simulated AI Demo mode'
    );
  };

  const handleResetDemo = () => {
    setProfile(DEFAULT_PROFILE);
    setProducts(DEFAULT_PRODUCTS);
    setCampaigns(DEFAULT_CAMPAIGNS);
    setDrafts(DEFAULT_DRAFTS);
    setSegments(DEFAULT_SEGMENTS);
    setAnalyticsEntries(DEFAULT_ANALYTICS);
    notify('Restored default demo data');
  };

  return (
    <div className="min-h-screen bg-[#F6F1E7] text-[#12261C] flex flex-col lg:flex-row">
      {/* Floating Status Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-sm flex items-center gap-2.5 bg-[#12261C] text-[#F6F1E7] px-4 py-3 rounded-2xl shadow-xl border border-[#4E7A63]"
        >
          <CheckCircle2 className="w-4 h-4 text-[#9CE0BE] shrink-0" />
          <span className="text-xs sm:text-sm font-medium">{toast.message}</span>
        </div>
      )}

      {/* Optional Gemini API Key Modal */}
      {apiModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#12261C]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#F6F1E7] border border-[#DDD2BE] rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#DDD2BE] pb-3">
              <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-[#1B4332]" />
                <h3 className="font-serif font-bold text-lg text-[#12261C]">
                  AI Mode & API Configuration
                </h3>
              </div>
              <button
                onClick={() => setApiModalOpen(false)}
                className="p-1.5 rounded-xl text-[#3F6250] hover:bg-[#EAE3D2]"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#2B4739] leading-relaxed">
              MarketMate AI runs immediately with clearly labelled{' '}
              <strong>Simulated AI Demo</strong> logic so you can demonstrate every feature
              offline or in class. Optionally enter your own Gemini API key below (stored only in
              this browser&apos;s <code>localStorage</code>).
            </p>

            <form onSubmit={handleSaveApiKey} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#12261C] mb-1">
                  Gemini API Key (Optional)
                </label>
                <input
                  type="password"
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  placeholder="Enter Gemini API key..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C9BC9F] text-sm text-[#12261C] focus:outline-none focus:ring-2 focus:ring-[#1B4332]"
                />
              </div>

              <div className="flex items-center justify-between pt-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setKeyInput('');
                    setGeminiApiKey('');
                    setApiModalOpen(false);
                    notify('Switched to Simulated AI Demo mode');
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#EAE3D2] text-[#12261C] hover:bg-[#DDD2BE]"
                >
                  Use Demo Mode
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#1B4332] text-[#F6F1E7] hover:bg-[#12261C]"
                >
                  Save Settings
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-[#12261C] text-[#F6F1E7] px-4 py-3 flex items-center justify-between border-b border-[#254535]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#D8ECE0] text-[#12261C] flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="font-serif font-bold text-base block truncate">MarketMate AI</span>
            <span className="text-[11px] text-[#D8ECE0]/80 block truncate">
              {profile.businessName} • {profile.category}
            </span>
          </div>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-xl bg-[#1B4332] text-[#F6F1E7]"
          aria-label="Open menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`${
          mobileOpen ? 'fixed inset-y-0 left-0 z-40 flex' : 'hidden'
        } lg:flex lg:sticky lg:top-0 lg:h-screen w-72 shrink-0 flex-col justify-between bg-[#12261C] text-[#F6F1E7] border-r border-[#234132] overflow-y-auto`}
      >
        <div className="p-5 space-y-5">
          <div className="flex items-center gap-3 pb-4 border-b border-[#234132]">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#D8ECE0] to-[#95C4AA] text-[#12261C] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif font-bold text-lg text-white leading-tight">
                MarketMate AI
              </h1>
              <p className="text-[11px] text-[#D8ECE0]/75">Smart Small-Business Assistant</p>
            </div>
          </div>

          {/* Business Summary Pill */}
          <div className="p-3.5 rounded-2xl bg-[#1B4332] border border-[#34644E]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#B7E4C7]">
                Business Profile
              </span>
              <button
                onClick={() => {
                  setActiveNav('profile');
                  setMobileOpen(false);
                }}
                className="text-[11px] text-[#D8ECE0] underline hover:text-white"
              >
                Edit
              </button>
            </div>
            <p className="font-bold text-sm text-white mt-1 truncate">{profile.businessName}</p>
            <p className="text-xs text-[#D8ECE0]/85 truncate">{profile.category}</p>
            <p className="text-[11px] text-[#D8ECE0]/70 flex items-center gap-1 mt-1 truncate">
              <MapPin className="w-3 h-3 shrink-0" />
              {profile.location}
            </p>
          </div>

          {/* 9 Sections */}
          <nav aria-label="Application Sections" className="space-y-1">
            {navItems.map((item, idx) => {
              const Icon = item.icon;
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveNav(item.id);
                    setMobileOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    active
                      ? 'bg-[#D8ECE0] text-[#12261C] font-semibold shadow-xs'
                      : 'text-[#D8ECE0]/85 hover:bg-[#1B4332] hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-[#12261C]' : 'text-[#95C4AA]'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-md font-semibold ${
                      active ? 'bg-[#12261C] text-[#D8ECE0]' : 'bg-[#1B4332] text-[#D8ECE0]/70'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-[#234132] bg-[#0D1C14] space-y-2">
          <button
            onClick={() => {
              setKeyInput(geminiApiKey);
              setApiModalOpen(true);
            }}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#1B4332] hover:bg-[#255742] text-xs font-medium text-[#D8ECE0] transition"
          >
            <span className="flex items-center gap-2">
              <KeyRound className="w-3.5 h-3.5 text-[#9CE0BE]" />
              {geminiApiKey ? 'Gemini Key Active' : 'Simulated AI Demo'}
            </span>
            <span className="text-[10px] underline">AI Mode</span>
          </button>

          <button
            onClick={handleResetDemo}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] text-[#D8ECE0]/75 hover:text-white hover:bg-[#1B4332]/60 transition"
          >
            <RotateCcw className="w-3 h-3" />
            Reset Demo Data
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
          {activeNav === 'dashboard' && (
            <DashboardView
              profile={profile}
              products={products}
              campaigns={campaigns}
              analyticsEntries={analyticsEntries}
              drafts={drafts}
              onNavigate={setActiveNav}
            />
          )}

          {activeNav === 'profile' && (
            <BusinessProfileView
              profile={profile}
              setProfile={setProfile}
              products={products}
              notify={notify}
            />
          )}

          {activeNav === 'products' && (
            <ProductsView
              profile={profile}
              products={products}
              setProducts={setProducts}
              notify={notify}
              onNavigate={setActiveNav}
            />
          )}

          {activeNav === 'content' && (
            <ContentStudioView
              profile={profile}
              products={products}
              drafts={drafts}
              setDrafts={setDrafts}
              geminiApiKey={geminiApiKey}
              notify={notify}
            />
          )}

          {activeNav === 'campaigns' && (
            <CampaignPlannerView
              profile={profile}
              products={products}
              campaigns={campaigns}
              setCampaigns={setCampaigns}
              geminiApiKey={geminiApiKey}
              prefillIdea={prefillCampaign}
              clearPrefillIdea={() => setPrefillCampaign(null)}
              notify={notify}
            />
          )}

          {activeNav === 'insights' && (
            <CustomerInsightsView
              profile={profile}
              segments={segments}
              setSegments={setSegments}
              onUseIdea={handleUseCampaignIdea}
              notify={notify}
            />
          )}

          {activeNav === 'offers' && (
            <SmartOffersView
              profile={profile}
              products={products}
              geminiApiKey={geminiApiKey}
              notify={notify}
            />
          )}

          {activeNav === 'analytics' && (
            <MarketingAnalyticsView
              campaigns={campaigns}
              analyticsEntries={analyticsEntries}
              setAnalyticsEntries={setAnalyticsEntries}
              notify={notify}
            />
          )}

          {activeNav === 'advisor' && (
            <GrowthAdvisorView
              profile={profile}
              products={products}
              geminiApiKey={geminiApiKey}
              notify={notify}
            />
          )}
        </main>

        {/* Clean Footer */}
        <footer className="border-t border-[#DDD2BE] bg-[#EAE3D2]/70 px-4 sm:px-8 py-4 text-xs text-[#3F6250]">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>
              <strong>MarketMate AI</strong> • Smart Marketing Assistant for Small Businesses
            </span>
            <span>
              Supports Cafés, Bakeries, Boutiques, Salons, Retail, Home & Online Businesses
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}

// ============================================================================
// 1. DASHBOARD VIEW
// ============================================================================
function DashboardView({ profile, products, campaigns, analyticsEntries, drafts, onNavigate }) {
  const metrics = useMemo(() => {
    const totalReach = analyticsEntries.reduce((sum, a) => sum + (Number(a.reach) || 0), 0);
    const avgEng =
      analyticsEntries.length > 0
        ? (
            analyticsEntries.reduce((sum, a) => sum + (Number(a.engagementRate) || 0), 0) /
            analyticsEntries.length
          ).toFixed(1)
        : '0.0';
    const enquiriesAndVisits = analyticsEntries.reduce(
      (sum, a) => sum + (Number(a.enquiries) || 0) + (Number(a.customerVisits) || 0),
      0
    );
    const activeCampaigns = campaigns.filter((c) => c.status === 'Active').length;
    const growthScore = Math.min(
      96,
      Math.max(45, Math.round(44 + campaigns.length * 5 + products.length * 3 + Number(avgEng) * 2.2))
    );
    return { totalReach, avgEng, enquiriesAndVisits, activeCampaigns, growthScore };
  }, [analyticsEntries, campaigns, products]);

  const upcomingCampaigns = campaigns.filter(
    (c) => c.status === 'Active' || c.status === 'Draft'
  );

  const recentActivity = [
    {
      label: 'Content Studio',
      detail: `${drafts.length} saved post draft(s) ready to copy or publish`,
      badge: 'Drafts Saved'
    },
    {
      label: 'Catalog',
      detail: `${products.length} active product/service item(s) linked to AI prompts`,
      badge: 'Catalog Ready'
    },
    {
      label: 'Analytics & Diagnostics',
      detail: `${analyticsEntries.length} campaign record(s) tracked with improvement tips`,
      badge: 'Demo Data'
    }
  ];

  const maxReach = Math.max(...analyticsEntries.map((a) => Number(a.reach) || 1), 1);

  return (
    <div className="space-y-6">
      {/* Photographic Hero Banner */}
      <section className="rounded-3xl overflow-hidden bg-[#12261C] text-[#F6F1E7] border border-[#274938] shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#D8ECE0] text-[#12261C]">
                  {profile.category}
                </span>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#1B4332] text-[#D8ECE0] border border-[#3B6C55]">
                  Includes Demo Sample Data
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                Welcome, {profile.businessName}
              </h2>
              <p className="text-sm sm:text-base text-[#D8ECE0]/90 leading-relaxed max-w-2xl">
                {profile.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() => onNavigate('content')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D8ECE0] text-[#12261C] text-xs sm:text-sm font-semibold hover:bg-white transition"
              >
                <Sparkles className="w-4 h-4" />
                Create Social Content
              </button>
              <button
                onClick={() => onNavigate('campaigns')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B4332] text-[#F6F1E7] text-xs sm:text-sm font-semibold hover:bg-[#255742] border border-[#3B6C55] transition"
              >
                <CalendarRange className="w-4 h-4" />
                New Campaign
              </button>
              <button
                onClick={() => onNavigate('advisor')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B4332] text-[#F6F1E7] text-xs sm:text-sm font-semibold hover:bg-[#255742] border border-[#3B6C55] transition"
              >
                <Compass className="w-4 h-4" />
                Growth Action Plan
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-56 lg:min-h-full">
            <SafeEditorialImage
              src={PHOTO_LIBRARY.cafeHero}
              alt={`${profile.businessName} welcoming interior`}
              fallbackLabel={profile.businessName}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12261C]/85 via-[#12261C]/20 to-transparent lg:bg-gradient-to-r lg:from-[#12261C] lg:via-[#12261C]/25 lg:to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs">
              <span className="px-3 py-1 rounded-full bg-[#12261C]/85 text-[#F6F1E7] border border-[#4E7A63]/50 font-medium truncate">
                📍 {profile.location}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#D8ECE0] text-[#12261C] font-bold shrink-0">
                Growth Score: {metrics.growthScore}/100
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Metric Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        <div className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#2B4739]">
              Total Campaigns
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#D8ECE0] text-[#12261C] font-semibold">
              {metrics.activeCampaigns} Active
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-[#12261C] mt-2.5">{campaigns.length}</p>
          <p className="text-xs text-[#3F6250] mt-1">Planned & running campaigns</p>
        </div>

        <div className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#2B4739]">
              Total Reach
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F6F1E7] text-[#3F6250]">
              Demo Data
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-[#12261C] mt-2.5">
            {metrics.totalReach.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-[#3F6250] mt-1">Unique people reached</p>
        </div>

        <div className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#2B4739]">
              Engagement Rate
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F6F1E7] text-[#3F6250]">
              Demo Data
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-[#12261C] mt-2.5">{metrics.avgEng}%</p>
          <p className="text-xs text-[#3F6250] mt-1">Avg likes, saves & replies</p>
        </div>

        <div className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#2B4739]">
              Enquiries & Visits
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F6F1E7] text-[#3F6250]">
              Demo Data
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-[#12261C] mt-2.5">
            {metrics.enquiriesAndVisits}
          </p>
          <p className="text-xs text-[#3F6250] mt-1">Messages & customer visits</p>
        </div>

        <div className="bg-gradient-to-br from-[#1B4332] to-[#12261C] text-[#F6F1E7] border border-[#2E5D48] rounded-2xl p-4 sm:p-5 sm:col-span-2 xl:col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#D8ECE0]">
              Growth Score
            </span>
            <TrendingUp className="w-4 h-4 text-[#9CE0BE]" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-white mt-2.5">
            {metrics.growthScore}
            <span className="text-sm font-normal text-[#D8ECE0]/75">/100</span>
          </p>
          <div className="w-full h-2 rounded-full bg-[#0C1912] mt-2 overflow-hidden">
            <div
              style={{ width: `${metrics.growthScore}%` }}
              className="h-full bg-[#9CE0BE] rounded-full"
            />
          </div>
        </div>
      </section>

      {/* Recommended Next Action */}
      <section className="bg-[#D8ECE0] border border-[#B2D3C0] rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#1B4332] text-[#F6F1E7] flex items-center justify-center shrink-0">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#1B4332]">
              Recommended Next Marketing Action
            </span>
            <h3 className="font-bold text-base text-[#12261C] mt-0.5">
              Promote &ldquo;{products[0]?.name || 'your top product'}&rdquo; with a clear WhatsApp
              or visit call to action
            </h3>
            <p className="text-xs sm:text-sm text-[#244234] mt-0.5">
              Targeted repeat and local campaigns convert best when paired with a direct message or
              simple welcome perk.
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('offers')}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#12261C] text-[#F6F1E7] text-xs font-semibold hover:bg-[#1B4332] transition shrink-0 self-start md:self-center"
        >
          View Smart Offers <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </section>

      {/* Upcoming Campaigns, Reach Chart & Recent Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-[#EAE3D2] border border-[#DDD2BE] rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif font-bold text-lg text-[#12261C]">
                Upcoming & Active Campaigns
              </h3>
              <p className="text-xs text-[#3F6250]">
                Sample entries labelled as Demo Data until edited or replaced
              </p>
            </div>
            <button
              onClick={() => onNavigate('campaigns')}
              className="text-xs font-semibold text-[#1B4332] hover:underline"
            >
              Open Planner →
            </button>
          </div>

          <div className="space-y-3">
            {upcomingCampaigns.slice(0, 4).map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-2xl bg-[#F6F1E7] border border-[#DDD2BE] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-[#12261C]">{c.name}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#D8ECE0] text-[#12261C] font-semibold">
                      {c.platform}
                    </span>
                    {c.isDemo && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#EAE3D2] text-[#3F6250]">
                        Demo Data
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#3F6250] mt-1">
                    {c.objective} • {c.productName}
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full self-start sm:self-center ${
                    c.status === 'Active'
                      ? 'bg-[#1B4332] text-[#F6F1E7]'
                      : 'bg-[#E2D8C3] text-[#2B4739]'
                  }`}
                >
                  {c.status}
                </span>
              </div>
            ))}
          </div>

          {/* Quick Reach Comparison Bars */}
          <div className="pt-3 border-t border-[#DDD2BE] space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2B4739]">
                Campaign Reach Snapshot
              </span>
              <span className="text-[11px] text-[#3F6250]">Illustrative Demo Data</span>
            </div>
            {analyticsEntries.map((item) => {
              const pct = Math.max(8, Math.round(((Number(item.reach) || 0) / maxReach) * 100));
              return (
                <div key={item.id} className="space-y-1">
                  <div className="flex justify-between text-xs text-[#12261C]">
                    <span className="font-medium truncate pr-2">{item.campaignName}</span>
                    <span className="font-bold shrink-0">
                      {Number(item.reach).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#DDD2BE] overflow-hidden">
                    <div style={{ width: `${pct}%` }} className="h-full bg-[#1B4332] rounded-full" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#EAE3D2] border border-[#DDD2BE] rounded-2xl p-5 sm:p-6 space-y-4">
          <h3 className="font-serif font-bold text-lg text-[#12261C]">Recent Marketing Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((act, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#F6F1E7] border border-[#DDD2BE] space-y-1"
              >
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#3F6250]">
                  <span>{act.label}</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#D8ECE0] text-[#12261C]">
                    {act.badge}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#12261C]">{act.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 2. BUSINESS PROFILE VIEW
// ============================================================================
const CATEGORIES = [
  'Cafés & Restaurants',
  'Bakeries & Food Businesses',
  'Clothing & Fashion Boutiques',
  'Beauty Salons & Spas',
  'Local Retail Shops',
  'Home-Based Businesses',
  'Small Online Businesses',
  'Local Service Providers'
];

const SIZES = [
  'Solo / Home-Based',
  'Micro Team (2–7 staff)',
  'Small Business (8–25 staff)',
  'Growing SMB (25+ staff)'
];

function BusinessProfileView({ profile, setProfile, products, notify }) {
  const [form, setForm] = useState(profile);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const handleSave = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.businessName.trim()) nextErrors.businessName = 'Business name is required.';
    if (!form.location.trim()) nextErrors.location = 'Location is required.';
    if (!form.description.trim()) nextErrors.description = 'Description is required.';
    if (!form.targetCustomers.trim()) nextErrors.targetCustomers = 'Target customers required.';
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      notify('Please complete required business profile fields.');
      return;
    }

    setProfile({
      ...form,
      businessName: form.businessName.trim(),
      location: form.location.trim()
    });
    notify('Business profile saved across MarketMate AI');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
            02 • Business Profile
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12261C] mt-1">
            Business Profile Setup
          </h2>
          <p className="text-sm text-[#3F6250] mt-0.5">
            Save your business details once so AI content, campaigns, offers, and advice stay
            tailored to your business.
          </p>
        </div>
        <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-[#D8ECE0] text-[#12261C] self-start sm:self-auto">
          {products.length} Product(s) in Catalog
        </span>
      </div>

      <form
        onSubmit={handleSave}
        noValidate
        className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-3xl p-5 sm:p-7 space-y-5"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#12261C] mb-1.5">
              Business Name *
            </label>
            <input
              type="text"
              value={form.businessName}
              onChange={(e) => setForm({ ...form, businessName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm text-[#12261C]"
            />
            {errors.businessName && (
              <p className="text-xs text-red-700 mt-1">{errors.businessName}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#12261C] mb-1.5">
              Business Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm text-[#12261C]"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#12261C] mb-1.5">
              Location *
            </label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm text-[#12261C]"
            />
            {errors.location && <p className="text-xs text-red-700 mt-1">{errors.location}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#12261C] mb-1.5">
              Business Size
            </label>
            <select
              value={form.businessSize}
              onChange={(e) => setForm({ ...form, businessSize: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm text-[#12261C]"
            >
              {SIZES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#12261C] mb-1.5">
            Business Description *
          </label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm text-[#12261C]"
          />
          {errors.description && <p className="text-xs text-red-700 mt-1">{errors.description}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#12261C] mb-1.5">
              Products & Services Summary
            </label>
            <textarea
              rows={2}
              value={form.productsSummary}
              onChange={(e) => setForm({ ...form, productsSummary: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm text-[#12261C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#12261C] mb-1.5">
              Target Customers *
            </label>
            <textarea
              rows={2}
              value={form.targetCustomers}
              onChange={(e) => setForm({ ...form, targetCustomers: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm text-[#12261C]"
            />
            {errors.targetCustomers && (
              <p className="text-xs text-red-700 mt-1">{errors.targetCustomers}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#12261C] mb-1.5">
              Social Media Handles
            </label>
            <input
              type="text"
              value={form.socialHandles}
              onChange={(e) => setForm({ ...form, socialHandles: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm text-[#12261C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#12261C] mb-1.5">
              Marketing Goals
            </label>
            <input
              type="text"
              value={form.marketingGoals}
              onChange={(e) => setForm({ ...form, marketingGoals: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm text-[#12261C]"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-[#DDD2BE] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[#3F6250]">
            Stored locally in your browser and shared across all sections.
          </span>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1B4332] text-[#F6F1E7] text-sm font-semibold hover:bg-[#12261C] transition"
          >
            <Check className="w-4 h-4" />
            Save Profile
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================================================================
// 3. PRODUCTS & SERVICES VIEW
// ============================================================================
const BLANK_PRODUCT = {
  name: '',
  description: '',
  price: '',
  category: 'Signature Offerings',
  imageUrl: PHOTO_LIBRARY.coffeePour
};

function ProductsView({ profile, products, setProducts, notify, onNavigate }) {
  const [form, setForm] = useState(BLANK_PRODUCT);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.description.trim() || Number(form.price) <= 0) {
      setError('Enter a name, description, and price greater than 0.');
      return;
    }
    setError('');

    if (editingId) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? {
                ...p,
                name: form.name.trim(),
                description: form.description.trim(),
                price: Number(form.price),
                category: form.category.trim() || 'General',
                imageUrl: form.imageUrl || PHOTO_LIBRARY.artisanCraft,
                isDemo: false
              }
            : p
        )
      );
      setEditingId(null);
      setForm(BLANK_PRODUCT);
      notify('Updated product / service');
    } else {
      const item = {
        id: `prod-${Date.now()}`,
        name: form.name.trim(),
        description: form.description.trim(),
        price: Number(form.price),
        category: form.category.trim() || 'General',
        imageUrl: form.imageUrl || PHOTO_LIBRARY.artisanCraft,
        isDemo: false
      };
      setProducts((prev) => [item, ...prev]);
      setForm(BLANK_PRODUCT);
      notify(`Added "${item.name}"`);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      description: item.description,
      price: String(item.price),
      category: item.category,
      imageUrl: item.imageUrl || PHOTO_LIBRARY.artisanCraft
    });
    setError('');
  };

  const handleDelete = (id, name) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setForm(BLANK_PRODUCT);
    }
    notify(`Deleted "${name}"`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
            03 • Products & Services
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12261C] mt-1">
            Products & Services Catalog
          </h2>
          <p className="text-sm text-[#3F6250] mt-0.5">
            Add, edit, and organize offerings for {profile.businessName} to use in content,
            campaigns, and smart offers.
          </p>
        </div>

        <button
          onClick={() => onNavigate('content')}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#D8ECE0] text-[#12261C] text-xs font-semibold hover:bg-[#c3e2d0] self-start sm:self-auto"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Generate Post for Catalog
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-[#EAE3D2] border border-[#DDD2BE] rounded-3xl p-5 sm:p-6 space-y-4 h-fit"
        >
          <div className="flex items-center justify-between border-b border-[#DDD2BE] pb-3">
            <h3 className="font-serif font-bold text-lg text-[#12261C]">
              {editingId ? 'Edit Item' : 'Add Product or Service'}
            </h3>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(BLANK_PRODUCT);
                }}
                className="text-xs font-semibold text-[#3F6250] underline"
              >
                Cancel
              </button>
            )}
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
              Name *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Linen Kurta Set or Hair Spa Session"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
                Price (₹) *
              </label>
              <input
                type="number"
                min="1"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="499"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
                Category
              </label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="e.g., Bakery, Apparel"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
              Description *
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Key features, ingredients, or service value..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
              Photo Style
            </label>
            <select
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
            >
              <option value={PHOTO_LIBRARY.coffeePour}>Coffee & Beverages</option>
              <option value={PHOTO_LIBRARY.bakeryPastry}>Bakery & Pastries</option>
              <option value={PHOTO_LIBRARY.diningTable}>Dining & Food</option>
              <option value={PHOTO_LIBRARY.boutiqueShop}>Boutique & Fashion</option>
              <option value={PHOTO_LIBRARY.salonSpa}>Beauty & Salon</option>
              <option value={PHOTO_LIBRARY.artisanCraft}>Artisan & Retail Goods</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#1B4332] text-[#F6F1E7] text-sm font-semibold hover:bg-[#12261C] transition flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            {editingId ? 'Save Product Changes' : 'Add Product / Service'}
          </button>
        </form>

        <div className="lg:col-span-7">
          {products.length === 0 ? (
            <div className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-3xl p-10 text-center space-y-2">
              <Package className="w-8 h-8 text-[#3F6250] mx-auto" />
              <p className="font-bold text-sm text-[#12261C]">No items in catalog yet</p>
              <p className="text-xs text-[#3F6250]">
                Add a product or service using the form to start generating tailored campaigns.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {products.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="h-40 relative">
                      <SafeEditorialImage
                        src={item.imageUrl}
                        alt={item.name}
                        fallbackLabel={item.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#12261C]/85 text-[#F6F1E7]">
                        {item.category}
                      </span>
                      {item.isDemo && (
                        <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#F6F1E7]/90 text-[#2B4739]">
                          Demo Item
                        </span>
                      )}
                    </div>
                    <div className="p-4 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-bold text-sm text-[#12261C]">{item.name}</h4>
                        <span className="font-bold text-sm text-[#1B4332] shrink-0">
                          ₹{Number(item.price).toLocaleString('en-IN')}
                        </span>
                      </div>
                      <p className="text-xs text-[#3F6250] leading-relaxed">{item.description}</p>
                    </div>
                  </div>

                  <div className="px-4 py-3 bg-[#F6F1E7] border-t border-[#DDD2BE] flex justify-end gap-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#EAE3D2] text-[#12261C] hover:bg-[#DDD2BE]"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id, item.name)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50 text-red-700 hover:bg-red-100"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. AI CONTENT STUDIO VIEW
// ============================================================================
function ContentStudioView({ profile, products, drafts, setDrafts, geminiApiKey, notify }) {
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [platform, setPlatform] = useState('Instagram');
  const [contentType, setContentType] = useState('Caption');
  const [tone, setTone] = useState('Friendly');
  const [targetAudience, setTargetAudience] = useState(profile.targetCustomers);
  const [objective, setObjective] = useState('Increase Footfall & Enquiries');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [statusText, setStatusText] = useState('Simulated AI Demo Mode');

  useEffect(() => {
    if (!selectedProductId && products.length > 0) {
      setSelectedProductId(products[0].id);
    }
  }, [products, selectedProductId]);

  const activeProduct =
    products.find((p) => p.id === selectedProductId) ||
    products[0] || {
      name: profile.productsSummary,
      price: 299,
      description: profile.description
    };

  const [output, setOutput] = useState({
    hook: `${activeProduct.name} at ${profile.businessName} ✨`,
    body: `${activeProduct.description} Available in ${profile.location} for ₹${activeProduct.price}, thoughtfully made for ${targetAudience}.`,
    promoMessage: `Special spotlight on ${activeProduct.name} (₹${activeProduct.price}) at ${profile.businessName} in ${profile.location}!`,
    productDescription: `${activeProduct.name} (₹${activeProduct.price}) — ${activeProduct.description}`,
    adCopy: `Discover ${activeProduct.name} in ${profile.location} (₹${activeProduct.price}). Visit ${profile.businessName} or message us today!`,
    cta: 'Message us or drop by today to order or learn more.',
    hashtags: `#${profile.businessName.replace(/[^a-zA-Z0-9]/g, '')} #LocalBusiness #ShopLocal #${profile.location.split(',')[0].trim().replace(/[^a-zA-Z0-9]/g, '')}`,
    mode: 'demo'
  });

  const buildDemoOutput = () => {
    const toneStyle = {
      Professional: 'Clear quality, dependable service, and straightforward value.',
      Friendly: 'Warmly crafted for neighbors, regulars, and first-time guests.',
      Catchy: 'A standout local favorite you will want to try and share.',
      Creative: 'Thoughtful details brought together for a memorable experience.',
      Premium: 'Refined craft, carefully chosen details, and elevated hospitality.'
    }[tone] || '';

    return {
      hook: `${activeProduct.name} — ${contentType} for ${profile.businessName}`,
      body: `${activeProduct.description} ${toneStyle} Tailored for ${targetAudience} in ${profile.location} at ₹${activeProduct.price}.`,
      promoMessage: `Featured at ${profile.businessName}: ${activeProduct.name} (₹${activeProduct.price}) — created to help ${objective.toLowerCase()}.`,
      productDescription: `${activeProduct.name} (₹${activeProduct.price}): ${activeProduct.description} Ideal for ${targetAudience}.`,
      adCopy: `${activeProduct.name} at ${profile.businessName} (${profile.location}) — ₹${activeProduct.price}. ${toneStyle}`,
      cta:
        platform === 'WhatsApp'
          ? `Reply to this chat for availability, pricing, or quick ordering.`
          : `Save this post, send a direct message, or visit ${profile.businessName} in ${profile.location} today.`,
      hashtags: `#${profile.businessName.replace(/[^a-zA-Z0-9]/g, '')} #${tone}Marketing #SmallBusinessGrowth #LocalFavorites`,
      mode: 'demo'
    };
  };

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);

    const prompt = `Generate marketing copy for "${profile.businessName}" (${profile.category}, ${profile.location}).
Product/Service: ${activeProduct.name} (₹${activeProduct.price}) — ${activeProduct.description}
Platform: ${platform}
Content Type: ${contentType}
Tone: ${tone}
Target Audience: ${targetAudience}
Objective: ${objective}

Return JSON with keys: hook, body, promoMessage, productDescription, adCopy, cta, hashtags.`;

    const schema = {
      type: 'OBJECT',
      properties: {
        hook: { type: 'STRING' },
        body: { type: 'STRING' },
        promoMessage: { type: 'STRING' },
        productDescription: { type: 'STRING' },
        adCopy: { type: 'STRING' },
        cta: { type: 'STRING' },
        hashtags: { type: 'STRING' }
      },
      required: ['hook', 'body', 'promoMessage', 'productDescription', 'adCopy', 'cta', 'hashtags']
    };

    const res = await generateWithGeminiOrDemo({
      apiKey: geminiApiKey,
      prompt,
      systemInstruction:
        'You write practical, clear social media copy, promotional messages, product descriptions, and ads for small businesses.',
      responseSchema: schema,
      demoBuilder: buildDemoOutput
    });

    setOutput({ ...res.data, mode: res.mode });
    setStatusText(res.note);
    setLoading(false);
    notify(
      res.mode === 'live'
        ? 'Generated live content with Gemini API'
        : 'Generated Simulated AI Demo content'
    );
  };

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedId(key);
    notify('Copied to clipboard');
    setTimeout(() => setCopiedId(null), 1600);
  };

  const handleSaveDraft = () => {
    const newDraft = {
      id: `draft-${Date.now()}`,
      title: `${activeProduct.name} (${platform} • ${contentType})`,
      productName: activeProduct.name,
      platform,
      contentType,
      tone,
      hook: output.hook,
      body: output.body,
      cta: output.cta,
      hashtags: output.hashtags,
      isDemo: output.mode !== 'live',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setDrafts((prev) => [newDraft, ...prev]);
    notify('Saved draft to history');
  };

  const fullPost = `${output.hook}\n\n${output.body}\n\n${output.cta}\n\n${output.hashtags}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
            04 • AI Content Studio
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12261C] mt-1">
            AI Content Studio
          </h2>
          <p className="text-sm text-[#3F6250] mt-0.5">
            Create captions, promotional posts, product descriptions, ads, CTAs, and hashtags.
          </p>
        </div>
        <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-[#D8ECE0] text-[#12261C] self-start sm:self-auto">
          {geminiApiKey ? 'Live Gemini Key Configured' : 'Simulated AI Demo Mode'}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleGenerate}
          className="lg:col-span-5 bg-[#EAE3D2] border border-[#DDD2BE] rounded-3xl p-5 sm:p-6 space-y-4 h-fit"
        >
          <div className="flex items-center gap-2 border-b border-[#DDD2BE] pb-3">
            <Sliders className="w-4 h-4 text-[#1B4332]" />
            <h3 className="font-serif font-bold text-base text-[#12261C]">Content Settings</h3>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
              Product or Service
            </label>
            <select
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (₹{p.price})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
                Platform
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
              >
                <option value="Instagram">Instagram</option>
                <option value="Facebook">Facebook</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="Other / Local">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
                Content Type
              </label>
              <select
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
              >
                <option value="Caption">Caption</option>
                <option value="Promotional Post">Promotional post</option>
                <option value="Product Description">Product description</option>
                <option value="Advertisement">Advertisement</option>
                <option value="Announcement">Announcement</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
                Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
              >
                <option value="Professional">Professional</option>
                <option value="Friendly">Friendly</option>
                <option value="Catchy">Catchy</option>
                <option value="Creative">Creative</option>
                <option value="Premium">Premium</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
                Objective
              </label>
              <input
                type="text"
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
              Target Audience
            </label>
            <input
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
            />
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 px-4 rounded-xl bg-[#1B4332] text-[#F6F1E7] text-sm font-semibold hover:bg-[#12261C] transition flex items-center justify-center gap-2"
            >
              <Sparkles className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Generating...' : 'GENERATE CONTENT'}
            </button>
            <button
              type="button"
              onClick={handleGenerate}
              disabled={loading}
              title="Regenerate"
              className="px-3.5 py-3 rounded-xl bg-[#D8ECE0] text-[#12261C] hover:bg-[#c3e2d0] transition"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>

          <p className="text-[11px] text-[#3F6250]">{statusText}</p>
        </form>

        <div className="lg:col-span-7 space-y-6">
          <div className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDD2BE] pb-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#1B4332] text-[#F6F1E7]">
                  {platform} • {contentType}
                </span>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#D8ECE0] text-[#12261C] font-semibold">
                  {output.mode === 'live' ? 'Live Gemini' : 'Simulated AI Demo'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy(fullPost, 'main')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#F6F1E7] border border-[#C9BC9F] text-[#12261C] hover:bg-[#D8ECE0]"
                >
                  {copiedId === 'main' ? (
                    <Check className="w-3.5 h-3.5 text-[#1B4332]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  Copy
                </button>
                <button
                  onClick={handleSaveDraft}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#12261C] text-[#F6F1E7] hover:bg-[#1B4332]"
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  Save Draft
                </button>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F6F1E7] border border-[#DDD2BE] space-y-2.5">
              <p className="font-bold text-sm text-[#12261C]">{output.hook}</p>
              <p className="text-sm text-[#244234] leading-relaxed">{output.body}</p>
              <p className="text-xs font-semibold text-[#1B4332]">CTA: {output.cta}</p>
              <p className="text-xs text-[#3F6250] font-medium">{output.hashtags}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-[#F6F1E7] border border-[#DDD2BE] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase text-[#3F6250]">Promo</span>
                  <button
                    onClick={() => handleCopy(output.promoMessage, 'promo')}
                    className="text-xs font-semibold text-[#1B4332] hover:underline"
                  >
                    Copy
                  </button>
                </div>
                <p className="text-xs text-[#12261C]">{output.promoMessage}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F6F1E7] border border-[#DDD2BE] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase text-[#3F6250]">
                    Description
                  </span>
                  <button
                    onClick={() => handleCopy(output.productDescription, 'desc')}
                    className="text-xs font-semibold text-[#1B4332] hover:underline"
                  >
                    Copy
                  </button>
                </div>
                <p className="text-xs text-[#12261C]">{output.productDescription}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F6F1E7] border border-[#DDD2BE] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase text-[#3F6250]">Ad Copy</span>
                  <button
                    onClick={() => handleCopy(output.adCopy, 'ad')}
                    className="text-xs font-semibold text-[#1B4332] hover:underline"
                  >
                    Copy
                  </button>
                </div>
                <p className="text-xs text-[#12261C]">{output.adCopy}</p>
              </div>
            </div>
          </div>

          {/* Saved Drafts */}
          <div className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-3xl p-5 sm:p-6 space-y-3">
            <h3 className="font-serif font-bold text-base text-[#12261C] flex items-center gap-2">
              <BookmarkCheck className="w-4 h-4 text-[#1B4332]" />
              Saved Drafts ({drafts.length})
            </h3>

            {drafts.length === 0 ? (
              <p className="text-xs text-[#3F6250]">No saved drafts yet.</p>
            ) : (
              <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                {drafts.map((d) => (
                  <div
                    key={d.id}
                    className="p-3.5 rounded-2xl bg-[#F6F1E7] border border-[#DDD2BE] flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-xs text-[#12261C]">{d.title}</span>
                        {d.isDemo && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#EAE3D2] text-[#3F6250]">
                            Demo Draft
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#244234] line-clamp-2">{d.body}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() =>
                          handleCopy(`${d.hook}\n\n${d.body}\n\n${d.cta}\n\n${d.hashtags}`, d.id)
                        }
                        className="p-1.5 rounded-lg bg-[#EAE3D2] text-[#12261C] hover:bg-[#D8ECE0]"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          setDrafts((prev) => prev.filter((item) => item.id !== d.id));
                          notify('Deleted draft');
                        }}
                        className="p-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. CAMPAIGN PLANNER VIEW
// ============================================================================
const PLAYBOOK_IDEAS = [
  {
    type: 'Product Launch',
    name: 'Signature Launch Spotlight',
    objective: 'Product Launch',
    platform: 'Instagram',
    audience: 'Local followers & early adopters',
    budget: 3000,
    summary: 'Teaser previews, launch day highlight, and limited first-batch callout.'
  },
  {
    type: 'Festive Promotion',
    name: 'Festive Bundle & Gifting Drive',
    objective: 'Festive Promotion',
    platform: 'WhatsApp',
    audience: 'Neighborhood families & gift buyers',
    budget: 4500,
    summary: 'Festive packs, pre-order reminders, and easy pickup slots.'
  },
  {
    type: 'Seasonal Campaign',
    name: 'Seasonal Favorites Refresh',
    objective: 'Seasonal Campaign',
    platform: 'Instagram',
    audience: 'Regulars & seasonal shoppers',
    budget: 2500,
    summary: 'Highlight seasonal products matched to weather and local routines.'
  },
  {
    type: 'Customer Retention',
    name: 'Repeat Customer Thank-You Loop',
    objective: 'Customer Retention',
    platform: 'WhatsApp',
    audience: 'Past buyers & repeat visitors',
    budget: 1500,
    summary: 'Reward returning customers with a member perk or priority booking.'
  },
  {
    type: 'New Customer Acquisition',
    name: 'First-Visit Welcome Campaign',
    objective: 'New Customer Acquisition',
    platform: 'Facebook',
    audience: 'Nearby residents discovering your business',
    budget: 3500,
    summary: 'Introduce your hero product with a clear first-visit invitation.'
  },
  {
    type: 'Weekend Promotion',
    name: 'Weekend Special & Browse Push',
    objective: 'Weekend Promotion',
    platform: 'Instagram',
    audience: 'Weekend planners & families',
    budget: 2500,
    summary: 'Build Thursday/Friday anticipation for weekend specials and visits.'
  },
  {
    type: 'Local Awareness',
    name: 'Neighborhood Visibility Sprint',
    objective: 'Local Awareness',
    platform: 'Google Business',
    audience: 'People nearby searching & exploring',
    budget: 2000,
    summary: 'Keep photos, hours, directions, and local posts fresh.'
  }
];

const BLANK_CAMPAIGN = {
  name: '',
  productName: '',
  objective: 'New Customer Acquisition',
  targetAudience: '',
  platform: 'Instagram',
  startDate: '2026-12-10',
  endDate: '2026-12-24',
  budget: '',
  status: 'Draft'
};

function CampaignPlannerView({
  profile,
  products,
  campaigns,
  setCampaigns,
  geminiApiKey,
  prefillIdea,
  clearPrefillIdea,
  notify
}) {
  const [form, setForm] = useState({
    ...BLANK_CAMPAIGN,
    productName: products[0]?.name || '',
    targetAudience: profile.targetCustomers
  });
  const [editingId, setEditingId] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All');
  const [error, setError] = useState('');
  const [ideas, setIdeas] = useState(PLAYBOOK_IDEAS);
  const [loadingIdeas, setLoadingIdeas] = useState(false);

  useEffect(() => {
    if (prefillIdea) {
      setEditingId(null);
      setForm({
        name: prefillIdea.name,
        productName: products[0]?.name || profile.productsSummary,
        objective: prefillIdea.objective,
        targetAudience: prefillIdea.audience || profile.targetCustomers,
        platform: prefillIdea.platform || 'Instagram',
        startDate: '2026-12-10',
        endDate: '2026-12-24',
        budget: prefillIdea.budget ? String(prefillIdea.budget) : '',
        status: 'Draft'
      });
      clearPrefillIdea();
    }
  }, [prefillIdea, products, profile, clearPrefillIdea]);

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.startDate || !form.endDate) {
      setError('Please provide campaign name, start date, and end date.');
      return;
    }
    setError('');

    const data = {
      name: form.name.trim(),
      productName: form.productName.trim() || products[0]?.name || 'Catalog',
      objective: form.objective,
      targetAudience: form.targetAudience.trim() || profile.targetCustomers,
      platform: form.platform,
      startDate: form.startDate,
      endDate: form.endDate,
      budget: form.budget !== '' ? Number(form.budget) : null,
      status: form.status,
      isDemo: false
    };

    if (editingId) {
      setCampaigns((prev) => prev.map((c) => (c.id === editingId ? { ...c, ...data } : c)));
      setEditingId(null);
      notify('Updated campaign');
    } else {
      setCampaigns((prev) => [{ id: `camp-${Date.now()}`, ...data }, ...prev]);
      notify(`Created campaign "${data.name}"`);
    }

    setForm({
      ...BLANK_CAMPAIGN,
      productName: products[0]?.name || '',
      targetAudience: profile.targetCustomers
    });
  };

  const handleEdit = (camp) => {
    setEditingId(camp.id);
    setForm({
      name: camp.name,
      productName: camp.productName,
      objective: camp.objective,
      targetAudience: camp.targetAudience,
      platform: camp.platform,
      startDate: camp.startDate,
      endDate: camp.endDate,
      budget: camp.budget != null ? String(camp.budget) : '',
      status: camp.status
    });
    setError('');
  };

  const handleDelete = (id, name) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
    if (editingId === id) setEditingId(null);
    notify(`Deleted "${name}"`);
  };

  const handleAiIdeas = async () => {
    setLoadingIdeas(true);
    const prodSummary = products.map((p) => `${p.name} (₹${p.price})`).join(', ');
    const prompt = `Suggest 4 marketing campaign ideas for "${profile.businessName}" (${profile.category}, ${profile.location}).
Products: ${prodSummary || profile.productsSummary}.
Audience: ${profile.targetCustomers}.
Return JSON array of 4 objects with keys: type, name, objective, platform, audience, budget (number), summary.`;

    const schema = {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          type: { type: 'STRING' },
          name: { type: 'STRING' },
          objective: { type: 'STRING' },
          platform: { type: 'STRING' },
          audience: { type: 'STRING' },
          budget: { type: 'NUMBER' },
          summary: { type: 'STRING' }
        },
        required: ['type', 'name', 'objective', 'platform', 'audience', 'budget', 'summary']
      }
    };

    const res = await generateWithGeminiOrDemo({
      apiKey: geminiApiKey,
      prompt,
      systemInstruction: 'You plan practical small-business campaigns in INR.',
      responseSchema: schema,
      demoBuilder: () => PLAYBOOK_IDEAS.slice(0, 4)
    });

    setIdeas(res.data);
    setLoadingIdeas(false);
    notify(
      res.mode === 'live'
        ? 'Generated live campaign ideas via Gemini API'
        : 'Refreshed Simulated AI Demo campaign ideas'
    );
  };

  const visibleCampaigns =
    filterStatus === 'All' ? campaigns : campaigns.filter((c) => c.status === filterStatus);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
            05 • Campaign Planner
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12261C] mt-1">
            Campaign Planner
          </h2>
          <p className="text-sm text-[#3F6250] mt-0.5">
            Create, edit, filter, and manage product launch, festive, seasonal, retention,
            acquisition, weekend, and local awareness campaigns.
          </p>
        </div>

        <button
          onClick={handleAiIdeas}
          disabled={loadingIdeas}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D8ECE0] text-[#12261C] text-xs font-semibold hover:bg-[#c3e2d0] self-start sm:self-auto"
        >
          <Sparkles className={`w-3.5 h-3.5 ${loadingIdeas ? 'animate-spin' : ''}`} />
          {loadingIdeas ? 'Generating...' : 'AI Campaign Ideas'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleSave}
          className="lg:col-span-5 bg-[#EAE3D2] border border-[#DDD2BE] rounded-3xl p-5 sm:p-6 space-y-3.5 h-fit"
        >
          <div className="flex items-center justify-between border-b border-[#DDD2BE] pb-3">
            <h3 className="font-serif font-bold text-lg text-[#12261C]">
              {editingId ? 'Edit Campaign' : 'Create Campaign'}
            </h3>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(BLANK_CAMPAIGN);
                }}
                className="text-xs font-semibold text-[#3F6250] underline"
              >
                Cancel
              </button>
            )}
          </div>

          {error && <p className="text-xs text-red-700 bg-red-50 p-2.5 rounded-xl">{error}</p>}

          <div>
            <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
              Campaign Name *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Weekend Brunch & Pastry Drop"
              className="w-full px-3.5 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
                Product / Service
              </label>
              <select
                value={form.productName}
                onChange={(e) => setForm({ ...form, productName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
                <option value="All Products & Services">All Products & Services</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
                Objective
              </label>
              <select
                value={form.objective}
                onChange={(e) => setForm({ ...form, objective: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
              >
                <option value="Product Launch">Product Launch</option>
                <option value="Festive Promotion">Festive Promotion</option>
                <option value="Seasonal Campaign">Seasonal Campaign</option>
                <option value="Customer Retention">Customer Retention</option>
                <option value="New Customer Acquisition">New Customer Acquisition</option>
                <option value="Weekend Promotion">Weekend Promotion</option>
                <option value="Local Awareness">Local Awareness</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
                Platform
              </label>
              <select
                value={form.platform}
                onChange={(e) => setForm({ ...form, platform: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
              >
                <option value="Instagram">Instagram</option>
                <option value="Facebook">Facebook</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="Google Business">Google Business</option>
                <option value="Multi-Channel">Multi-Channel</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
              >
                <option value="Draft">Draft</option>
                <option value="Active">Active</option>
                <option value="Paused">Paused</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#12261C] mb-1">
              Target Audience
            </label>
            <input
              type="text"
              value={form.targetAudience}
              onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#12261C] mb-1">
                Start *
              </label>
              <input
                type="date"
                value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                className="w-full px-2.5 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#12261C] mb-1">
                End *
              </label>
              <input
                type="date"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                className="w-full px-2.5 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#12261C] mb-1">
                Budget (₹)
              </label>
              <input
                type="number"
                min="0"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                placeholder="Optional"
                className="w-full px-2.5 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-xs"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#1B4332] text-[#F6F1E7] text-sm font-semibold hover:bg-[#12261C] transition"
          >
            {editingId ? 'Save Campaign Changes' : 'Save Campaign'}
          </button>
        </form>

        <div className="lg:col-span-7 bg-[#EAE3D2] border border-[#DDD2BE] rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDD2BE] pb-3">
            <h3 className="font-serif font-bold text-lg text-[#12261C]">
              Campaigns ({visibleCampaigns.length})
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Active', 'Draft', 'Paused', 'Completed'].map((st) => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                    filterStatus === st
                      ? 'bg-[#12261C] text-[#F6F1E7]'
                      : 'bg-[#F6F1E7] text-[#2B4739] hover:bg-[#D8ECE0]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {visibleCampaigns.map((camp) => (
              <div
                key={camp.id}
                className="p-4 rounded-2xl bg-[#F6F1E7] border border-[#DDD2BE] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-[#12261C]">{camp.name}</span>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#D8ECE0] text-[#12261C] font-semibold">
                      {camp.platform}
                    </span>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#EAE3D2] text-[#2B4739]">
                      {camp.status}
                    </span>
                    {camp.isDemo && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#EAE3D2] text-[#3F6250]">
                        Demo Data
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#3F6250]">
                    {camp.objective} • {camp.productName}
                  </p>
                  <p className="text-[11px] text-[#3F6250]">
                    {camp.startDate} → {camp.endDate}
                    {camp.budget != null ? ` • Budget: ₹${Number(camp.budget).toLocaleString('en-IN')}` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleEdit(camp)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#EAE3D2] text-[#12261C] hover:bg-[#DDD2BE]"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(camp.id, camp.name)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-red-50 text-red-700 hover:bg-red-100"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Campaign Idea Cards */}
      <div className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-3xl p-5 sm:p-6 space-y-4">
        <h3 className="font-serif font-bold text-lg text-[#12261C]">
          Campaign Ideas Across Themes
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {ideas.map((idea, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-[#F6F1E7] border border-[#DDD2BE] flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#D8ECE0] text-[#12261C]">
                  {idea.type}
                </span>
                <h4 className="font-bold text-sm text-[#12261C]">{idea.name}</h4>
                <p className="text-xs text-[#3F6250] leading-relaxed">{idea.summary}</p>
              </div>
              <button
                onClick={() => handleUseCampaignIdea(idea)}
                className="w-full py-2 rounded-xl bg-[#12261C] text-[#F6F1E7] text-xs font-semibold hover:bg-[#1B4332] transition flex items-center justify-center gap-1"
              >
                Use Idea <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. CUSTOMER INSIGHTS & SEGMENTATION VIEW
// ============================================================================
function CustomerInsightsView({ profile, segments, setSegments, onUseIdea, notify }) {
  const [selectedId, setSelectedId] = useState(segments[0]?.id || '');
  const [showCreate, setShowCreate] = useState(false);
  const [newSeg, setNewSeg] = useState({
    name: '',
    ageGroup: '24–38 years',
    location: profile.location,
    interests: '',
    buyingBehaviour: '',
    productPreferences: '',
    marketingGoal: 'Increase repeat visits',
    description: '',
    needs: '',
    platforms: 'Instagram, WhatsApp',
    contentIdeas: '',
    attractionTactics: ''
  });

  const current = segments.find((s) => s.id === selectedId) || segments[0];

  const handleAddSegment = (e) => {
    e.preventDefault();
    if (!newSeg.name.trim()) {
      notify('Please enter a segment name.');
      return;
    }
    const item = {
      id: `seg-${Date.now()}`,
      name: newSeg.name.trim(),
      categoryFocus: profile.category,
      ageGroup: newSeg.ageGroup,
      location: newSeg.location || profile.location,
      interests: newSeg.interests || 'Local offerings & quality service',
      buyingBehaviour: newSeg.buyingBehaviour || 'Responds to helpful offers',
      productPreferences: newSeg.productPreferences || profile.productsSummary,
      marketingGoal: newSeg.marketingGoal,
      description:
        newSeg.description || `Illustrative/custom segment created for ${profile.businessName}.`,
      needs: newSeg.needs || 'Clear value, reliability, and easy contact.',
      platforms: newSeg.platforms
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      contentIdeas: newSeg.contentIdeas || 'Behind-the-scenes posts and clear value highlights.',
      attractionTactics: newSeg.attractionTactics || 'Offer a simple welcome or repeat perk.',
      photo: PHOTO_LIBRARY.bakeryPastry,
      isCustom: true
    };
    setSegments((prev) => [item, ...prev]);
    setSelectedId(item.id);
    setShowCreate(false);
    setNewSeg({
      name: '',
      ageGroup: '24–38 years',
      location: profile.location,
      interests: '',
      buyingBehaviour: '',
      productPreferences: '',
      marketingGoal: 'Increase repeat visits',
      description: '',
      needs: '',
      platforms: 'Instagram, WhatsApp',
      contentIdeas: '',
      attractionTactics: ''
    });
    notify(`Added segment "${item.name}"`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
            06 • Customer Insights
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12261C] mt-1">
            Customer Segmentation
          </h2>
          <p className="text-sm text-[#3F6250] mt-0.5">
            Select a customer segment to inspect needs, channels, content ideas, and ways to attract
            them.
          </p>
        </div>

        <button
          onClick={() => setShowCreate(!showCreate)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1B4332] text-[#F6F1E7] text-xs font-semibold hover:bg-[#12261C] self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          {showCreate ? 'Close Form' : 'Add Segment'}
        </button>
      </div>

      {showCreate && (
        <form
          onSubmit={handleAddSegment}
          className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-3xl p-5 sm:p-6 space-y-3"
        >
          <h3 className="font-serif font-bold text-base text-[#12261C]">New Customer Segment</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="Segment Name *"
              value={newSeg.name}
              onChange={(e) => setNewSeg({ ...newSeg, name: e.target.value })}
              className="px-3.5 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
            />
            <input
              type="text"
              placeholder="Age Group"
              value={newSeg.ageGroup}
              onChange={(e) => setNewSeg({ ...newSeg, ageGroup: e.target.value })}
              className="px-3.5 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
            />
            <input
              type="text"
              placeholder="Location"
              value={newSeg.location}
              onChange={(e) => setNewSeg({ ...newSeg, location: e.target.value })}
              className="px-3.5 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
            />
            <input
              type="text"
              placeholder="Interests"
              value={newSeg.interests}
              onChange={(e) => setNewSeg({ ...newSeg, interests: e.target.value })}
              className="px-3.5 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
            />
            <input
              type="text"
              placeholder="Buying Behaviour"
              value={newSeg.buyingBehaviour}
              onChange={(e) => setNewSeg({ ...newSeg, buyingBehaviour: e.target.value })}
              className="px-3.5 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
            />
            <input
              type="text"
              placeholder="Product Preferences"
              value={newSeg.productPreferences}
              onChange={(e) => setNewSeg({ ...newSeg, productPreferences: e.target.value })}
              className="px-3.5 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#1B4332] text-[#F6F1E7] text-xs font-semibold"
            >
              Save Segment
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {segments.map((seg) => {
          const active = current?.id === seg.id;
          return (
            <button
              key={seg.id}
              onClick={() => setSelectedId(seg.id)}
              className={`text-left rounded-2xl overflow-hidden border transition flex flex-col justify-between ${
                active
                  ? 'bg-[#D8ECE0] border-[#1B4332] ring-2 ring-[#1B4332]/25'
                  : 'bg-[#EAE3D2] border-[#DDD2BE] hover:bg-[#F6F1E7]'
              }`}
            >
              <div>
                <div className="h-32 relative">
                  <SafeEditorialImage
                    src={seg.photo}
                    alt={seg.name}
                    fallbackLabel={seg.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 right-2.5 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#12261C]/85 text-[#F6F1E7]">
                    {seg.isCustom ? 'Custom Segment' : 'Illustrative Segment'}
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="font-bold text-sm text-[#12261C]">{seg.name}</h3>
                  <p className="text-xs text-[#3F6250]">
                    {seg.ageGroup} • {seg.location}
                  </p>
                  <p className="text-xs text-[#244234] line-clamp-2 pt-1">{seg.description}</p>
                </div>
              </div>
              <div className="px-4 pb-3 text-[11px] font-semibold text-[#1B4332]">
                {active ? 'Selected Segment ↓' : 'Inspect Segment →'}
              </div>
            </button>
          );
        })}
      </div>

      {current && (
        <div className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-3xl p-5 sm:p-7 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#DDD2BE] pb-4">
            <div>
              <span className="text-[11px] font-bold uppercase text-[#3F6250]">
                {current.isCustom
                  ? 'User-Defined Segment'
                  : 'Illustrative Example Segment (Not Live Customer Data)'}
              </span>
              <h3 className="font-serif text-xl font-bold text-[#12261C] mt-0.5">
                {current.name}
              </h3>
            </div>
            <button
              onClick={() =>
                onUseIdea({
                  name: `Campaign for ${current.name}`,
                  objective: current.marketingGoal,
                  platform: current.platforms[0]?.includes('WhatsApp') ? 'WhatsApp' : 'Instagram',
                  audience: `${current.name} (${current.ageGroup})`,
                  budget: 2500
                })
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1B4332] text-[#F6F1E7] text-xs font-semibold hover:bg-[#12261C] self-start md:self-auto"
            >
              Plan Campaign for Segment <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-[#F6F1E7] border border-[#DDD2BE] space-y-1.5">
              <p className="font-bold uppercase text-[#1B4332]">Demographics & Behaviour</p>
              <p>
                <strong>Age & Location:</strong> {current.ageGroup} • {current.location}
              </p>
              <p>
                <strong>Interests:</strong> {current.interests}
              </p>
              <p>
                <strong>Buying Behaviour:</strong> {current.buyingBehaviour}
              </p>
              <p>
                <strong>Preferences:</strong> {current.productPreferences}
              </p>
              <p>
                <strong>Marketing Goal:</strong> {current.marketingGoal}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F6F1E7] border border-[#DDD2BE] space-y-1.5">
              <p className="font-bold uppercase text-[#1B4332]">Segment Description & Needs</p>
              <p className="leading-relaxed">{current.description}</p>
              <p className="leading-relaxed pt-1">
                <strong>Customer Needs:</strong> {current.needs}
              </p>
              <div className="pt-2 flex flex-wrap gap-1.5">
                {current.platforms.map((p, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-[#D8ECE0] text-[#12261C] font-semibold"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F6F1E7] border border-[#DDD2BE] space-y-1.5">
              <p className="font-bold uppercase text-[#1B4332]">Content & Attraction</p>
              <p className="leading-relaxed">
                <strong>Content Ideas:</strong> {current.contentIdeas}
              </p>
              <p className="leading-relaxed pt-1">
                <strong>How to Attract:</strong> {current.attractionTactics}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 7. SMART OFFERS & DISCOUNTS VIEW
// ============================================================================
function createSmartOffers(profile, products) {
  const first = products[0] || { name: 'Signature Product', price: 299 };
  const second = products[1] || { name: 'Companion Item', price: 199 };

  return [
    {
      type: 'Percentage Discount',
      title: `15% Off First ${first.name} Order`,
      description: `Introductory 15% discount on ${first.name} (₹${first.price}) for new customers in ${profile.location}.`,
      audience: `New local customers (${profile.targetCustomers})`,
      duration: '14 days',
      benefit: 'Encourages first-time trial while protecting regular menu/catalog pricing.',
      promoMessage: `Welcome to ${profile.businessName}! Enjoy 15% off ${first.name} on your first visit in ${profile.location}.`
    },
    {
      type: 'Buy-One-Get-One (BOGO)',
      title: `BOGO Spotlight on ${second.name}`,
      description: `Pair ${second.name} with a companion item during select hours to invite sharing.`,
      audience: 'Friends, pairs & small groups',
      duration: 'Selected weekdays',
      benefit: 'Drives group visits and social word-of-mouth.',
      promoMessage: `Bring someone along to ${profile.businessName}! Enjoy our BOGO spotlight on ${second.name} during select hours.`
    },
    {
      type: 'Product Bundle',
      title: `${first.name} + ${second.name} Bundle`,
      description: `Curated bundle combining ${first.name} and ${second.name} at a clear combo price.`,
      audience: 'Value-conscious buyers & regulars',
      duration: 'Monthly feature',
      benefit: 'Raises average order value and showcases two offerings together.',
      promoMessage: `Bundle & save at ${profile.businessName}: get ${first.name} together with ${second.name}.`
    },
    {
      type: 'First-Time Customer Discount',
      title: '₹75 First-Visit Welcome Offer',
      description: 'Flat ₹75 off a qualifying first order for newcomers discovering your business.',
      audience: 'First-time local visitors',
      duration: '30 days',
      benefit: 'Converts social discovery into real store visits or orders.',
      promoMessage: `First time at ${profile.businessName}? Take ₹75 off your opening order in ${profile.location}!`
    },
    {
      type: 'Loyalty Reward',
      title: '5th-Visit Regulars Reward',
      description: 'Give repeat customers a complimentary treat or perk on their 5th visit or purchase.',
      audience: 'Repeat customers & regulars',
      duration: 'Ongoing',
      benefit: 'Strengthens repeat habit and customer retention.',
      promoMessage: `Thank you for visiting ${profile.businessName}! Your 5th visit unlocks a special regulars reward.`
    },
    {
      type: 'Referral Offer',
      title: 'Refer a Friend — Both Save ₹100',
      description: 'When a customer refers a friend who completes an order, both receive ₹100 off their next order.',
      audience: 'Satisfied customers & local network',
      duration: 'Ongoing',
      benefit: 'Low-cost acquisition through trusted personal recommendations.',
      promoMessage: `Love ${profile.businessName}? Refer a friend in ${profile.location} and you both get ₹100 off!`
    },
    {
      type: 'Festival Offer',
      title: 'Festive Celebration Special',
      description: `Seasonal packaging and bundle featuring ${first.name} for festive gatherings and gifting.`,
      audience: 'Families & festive shoppers',
      duration: 'Festive window',
      benefit: 'Captures seasonal gifting demand and higher order values.',
      promoMessage: `Celebrate with ${profile.businessName}! Reserve our festive ${first.name} special while available.`
    },
    {
      type: 'Slow-Day Promotion',
      title: 'Quiet-Hour / Off-Peak Perk',
      description: 'Special perk during quieter weekday or mid-afternoon hours.',
      audience: 'Flexible locals & off-peak visitors',
      duration: 'Weekly off-peak hours',
      benefit: 'Improves capacity utilization during slower hours.',
      promoMessage: `Enjoy a calm visit to ${profile.businessName} during off-peak hours and claim our quiet-hour perk!`
    }
  ];
}

function SmartOffersView({ profile, products, geminiApiKey, notify }) {
  const [offers, setOffers] = useState(() => createSmartOffers(profile, products));
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);

  useEffect(() => {
    setOffers(createSmartOffers(profile, products));
  }, [profile, products]);

  const handleGenerateOffers = async () => {
    setLoading(true);
    const prodList = products.map((p) => `${p.name} (₹${p.price})`).join(', ');
    const prompt = `Suggest 4 promotional offers for "${profile.businessName}" (${profile.category}, ${profile.location}).
Products: ${prodList || profile.productsSummary}.
Target customers: ${profile.targetCustomers}.
Return JSON array of 4 objects with keys: type, title, description, audience, duration, benefit, promoMessage.`;

    const schema = {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          type: { type: 'STRING' },
          title: { type: 'STRING' },
          description: { type: 'STRING' },
          audience: { type: 'STRING' },
          duration: { type: 'STRING' },
          benefit: { type: 'STRING' },
          promoMessage: { type: 'STRING' }
        },
        required: ['type', 'title', 'description', 'audience', 'duration', 'benefit', 'promoMessage']
      }
    };

    const res = await generateWithGeminiOrDemo({
      apiKey: geminiApiKey,
      prompt,
      systemInstruction: 'You design practical small-business promotional offers in INR.',
      responseSchema: schema,
      demoBuilder: () => createSmartOffers(profile, products).slice(0, 4)
    });

    setOffers(res.data);
    setLoading(false);
    notify(
      res.mode === 'live'
        ? 'Generated live offers via Gemini API'
        : 'Refreshed Simulated AI Demo offers'
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
            07 • Smart Offers
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12261C] mt-1">
            Smart Offers & Discounts
          </h2>
          <p className="text-sm text-[#3F6250] mt-0.5">
            Discount, BOGO, bundle, first-time, loyalty, referral, festival, and slow-day offer
            ideas tailored to {profile.businessName}.
          </p>
        </div>

        <button
          onClick={handleGenerateOffers}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B4332] text-[#F6F1E7] text-xs font-semibold hover:bg-[#12261C] self-start sm:self-auto"
        >
          <Sparkles className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Generating...' : 'AI Offer Ideas'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {offers.map((offer, idx) => (
          <div
            key={idx}
            className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-2xl p-5 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#D8ECE0] text-[#12261C]">
                  {offer.type}
                </span>
                <span className="text-[11px] text-[#3F6250] font-medium">{offer.duration}</span>
              </div>
              <h3 className="font-bold text-base text-[#12261C]">{offer.title}</h3>
              <p className="text-xs sm:text-sm text-[#244234] leading-relaxed">{offer.description}</p>
              <p className="text-xs text-[#3F6250]">
                <strong className="text-[#12261C]">Audience:</strong> {offer.audience}
              </p>
              <p className="text-xs text-[#1B4332] font-medium">
                <strong>Benefit:</strong> {offer.benefit}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F6F1E7] border border-[#DDD2BE] space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase text-[#3F6250]">
                  Promotional Message
                </span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(offer.promoMessage);
                    setCopiedIdx(idx);
                    notify('Copied promotional message');
                    setTimeout(() => setCopiedIdx(null), 1500);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4332] hover:underline"
                >
                  {copiedIdx === idx ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-[#12261C]">{offer.promoMessage}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 8. MARKETING ANALYTICS & CAMPAIGN IMPROVEMENT VIEW
// ============================================================================
function MarketingAnalyticsView({ campaigns, analyticsEntries, setAnalyticsEntries, notify }) {
  const [form, setForm] = useState({
    campaignName: campaigns[0]?.name || 'Morning Brew & Bake Walk-In Push',
    objective: 'New Customer Acquisition',
    reach: '8200',
    impressions: '12400',
    engagementRate: '2.3',
    clicks: '150',
    enquiries: '16',
    customerVisits: '12'
  });

  const [selectedId, setSelectedId] = useState(analyticsEntries[0]?.id || '');

  const currentEntry =
    analyticsEntries.find((a) => a.id === selectedId) ||
    analyticsEntries[0] || {
      campaignName: form.campaignName,
      objective: form.objective,
      reach: Number(form.reach),
      impressions: Number(form.impressions),
      engagementRate: Number(form.engagementRate),
      clicks: Number(form.clicks),
      enquiries: Number(form.enquiries),
      customerVisits: Number(form.customerVisits),
      isDemo: false
    };

  const analysis = useMemo(() => analyzeCampaignResults(currentEntry), [currentEntry]);

  const totals = useMemo(() => {
    return analyticsEntries.reduce(
      (acc, a) => ({
        reach: acc.reach + (Number(a.reach) || 0),
        impressions: acc.impressions + (Number(a.impressions) || 0),
        clicks: acc.clicks + (Number(a.clicks) || 0),
        enquiries: acc.enquiries + (Number(a.enquiries) || 0),
        visits: acc.visits + (Number(a.customerVisits) || 0)
      }),
      { reach: 0, impressions: 0, clicks: 0, enquiries: 0, visits: 0 }
    );
  }, [analyticsEntries]);

  const handleLog = (e) => {
    e.preventDefault();
    if (!form.campaignName.trim() || Number(form.reach) <= 0) {
      notify('Enter a campaign name and positive reach.');
      return;
    }

    const entry = {
      id: `ana-${Date.now()}`,
      campaignName: form.campaignName.trim(),
      objective: form.objective,
      reach: Number(form.reach) || 0,
      impressions: Number(form.impressions) || Number(form.reach) || 0,
      engagementRate: Number(form.engagementRate) || 0,
      clicks: Number(form.clicks) || 0,
      enquiries: Number(form.enquiries) || 0,
      customerVisits: Number(form.customerVisits) || 0,
      isDemo: false
    };

    setAnalyticsEntries((prev) => [entry, ...prev]);
    setSelectedId(entry.id);
    notify(`Logged results for "${entry.campaignName}"`);
  };

  const maxReach = Math.max(...analyticsEntries.map((a) => Number(a.reach) || 1), 1);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
            08 • Marketing Analytics & Improvement
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12261C] mt-1">
            Marketing Analytics & Improvement
          </h2>
          <p className="text-sm text-[#3F6250] mt-0.5">
            Compare campaign metrics, log your own results, and inspect practical improvement
            suggestions.
          </p>
        </div>
        <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-[#EAE3D2] border border-[#DDD2BE] text-[#2B4739] self-start sm:self-auto">
          Sample figures labelled as Illustrative Demo Data
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
        <div className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-2xl p-4">
          <span className="text-[11px] font-bold uppercase text-[#3F6250]">Reach</span>
          <p className="text-xl sm:text-2xl font-bold text-[#12261C] mt-1">
            {totals.reach.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-2xl p-4">
          <span className="text-[11px] font-bold uppercase text-[#3F6250]">Impressions</span>
          <p className="text-xl sm:text-2xl font-bold text-[#12261C] mt-1">
            {totals.impressions.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-2xl p-4">
          <span className="text-[11px] font-bold uppercase text-[#3F6250]">Clicks</span>
          <p className="text-xl sm:text-2xl font-bold text-[#12261C] mt-1">
            {totals.clicks.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-2xl p-4">
          <span className="text-[11px] font-bold uppercase text-[#3F6250]">Enquiries</span>
          <p className="text-xl sm:text-2xl font-bold text-[#12261C] mt-1">{totals.enquiries}</p>
        </div>
        <div className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-2xl p-4 col-span-2 sm:col-span-1">
          <span className="text-[11px] font-bold uppercase text-[#3F6250]">Visits</span>
          <p className="text-xl sm:text-2xl font-bold text-[#12261C] mt-1">{totals.visits}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-[#EAE3D2] border border-[#DDD2BE] rounded-3xl p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="font-serif font-bold text-lg text-[#12261C]">Campaign Comparison</h3>
            <p className="text-xs text-[#3F6250]">
              Click any campaign to see why and how to improve its results
            </p>
          </div>

          <div className="space-y-3">
            {analyticsEntries.map((item) => {
              const pct = Math.max(8, Math.round(((Number(item.reach) || 0) / maxReach) * 100));
              const active = currentEntry.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition space-y-2 ${
                    active
                      ? 'bg-[#D8ECE0] border-[#1B4332]'
                      : 'bg-[#F6F1E7] border-[#DDD2BE] hover:bg-white/70'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-[#12261C]">{item.campaignName}</span>
                      {item.isDemo && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#EAE3D2] text-[#3F6250]">
                          Illustrative Demo Data
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-bold text-[#1B4332]">
                      Eng {item.engagementRate}% • {item.clicks} clicks •{' '}
                      {(Number(item.enquiries) || 0) + (Number(item.customerVisits) || 0)} outcomes
                    </span>
                  </div>

                  <div className="w-full h-2.5 rounded-full bg-[#DDD2BE] overflow-hidden">
                    <div
                      style={{ width: `${pct}%` }}
                      className="h-full bg-[#1B4332] rounded-full transition-all duration-500"
                    />
                  </div>

                  <div className="flex justify-between text-[11px] text-[#3F6250]">
                    <span>Reach: {Number(item.reach).toLocaleString('en-IN')}</span>
                    <span>
                      Enquiries: {item.enquiries} • Customer Visits: {item.customerVisits}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <form
          onSubmit={handleLog}
          className="lg:col-span-5 bg-[#EAE3D2] border border-[#DDD2BE] rounded-3xl p-5 sm:p-6 space-y-3 h-fit"
        >
          <h3 className="font-serif font-bold text-lg text-[#12261C] border-b border-[#DDD2BE] pb-2.5">
            Enter Campaign Results
          </h3>

          <div>
            <label className="block text-[11px] font-bold uppercase text-[#12261C] mb-1">
              Campaign Name *
            </label>
            <input
              type="text"
              value={form.campaignName}
              onChange={(e) => setForm({ ...form, campaignName: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-[#12261C] mb-1">
              Objective
            </label>
            <input
              type="text"
              value={form.objective}
              onChange={(e) => setForm({ ...form, objective: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#12261C] mb-1">
                Reach *
              </label>
              <input
                type="number"
                min="1"
                value={form.reach}
                onChange={(e) => setForm({ ...form, reach: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#12261C] mb-1">
                Engagement (%)
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                value={form.engagementRate}
                onChange={(e) => setForm({ ...form, engagementRate: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#12261C] mb-1">
                Clicks
              </label>
              <input
                type="number"
                min="0"
                value={form.clicks}
                onChange={(e) => setForm({ ...form, clicks: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#12261C] mb-1">
                Enquiries
              </label>
              <input
                type="number"
                min="0"
                value={form.enquiries}
                onChange={(e) => setForm({ ...form, enquiries: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-[11px] font-bold uppercase text-[#12261C] mb-1">
                Customer Visits
              </label>
              <input
                type="number"
                min="0"
                value={form.customerVisits}
                onChange={(e) => setForm({ ...form, customerVisits: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#F6F1E7] border border-[#C9BC9F] text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#1B4332] text-[#F6F1E7] text-sm font-semibold hover:bg-[#12261C] transition"
          >
            Analyze & Save Results
          </button>
        </form>
      </div>

      {/* Improvement Suggestions with WHY */}
      <div className="bg-gradient-to-br from-[#12261C] to-[#1B4332] text-[#F6F1E7] rounded-3xl p-5 sm:p-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#376852] pb-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#9CE0BE]">
              Campaign Improvement Suggestions
            </span>
            <h3 className="font-serif text-xl font-bold text-white mt-0.5">
              Diagnostic Review: {currentEntry.campaignName}
            </h3>
          </div>
          <div className="text-xs bg-[#12261C]/75 px-3.5 py-2 rounded-xl border border-[#376852]">
            CTR: <strong>{analysis.ctr}%</strong> • Click-to-Outcome:{' '}
            <strong>{analysis.conversionRate}%</strong> ({analysis.totalOutcomes} outcomes)
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {analysis.suggestions.map((sug, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-[#F6F1E7] text-[#12261C] border border-[#DDD2BE] space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#1B4332]">{sug.area}</span>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#D8ECE0] text-[#12261C]">
                  {sug.priority}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#12261C]">{sug.recommendation}</p>
              <p className="text-xs text-[#3F6250] leading-relaxed">
                <strong className="text-[#12261C]">Why this helps:</strong> {sug.why}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 9. AI GROWTH ADVISOR VIEW
// ============================================================================
const GOALS = [
  'Increase sales',
  'Attract new customers',
  'Improve social media engagement',
  'Promote a new product',
  'Increase repeat customers',
  'Improve local brand awareness'
];

function createGrowthPlan(goal, profile, products) {
  const lead = products[0]?.name || profile.productsSummary;
  const paired = products[1]?.name || 'a complementary item';

  const map = {
    'Increase sales': [
      {
        step: 'Step 1 • Highlight High-Value Bundles',
        action: `Pair "${lead}" with "${paired}" in ${profile.location} so customers see clear combo value.`,
        outcome: 'Increases average order value without deep discounting.'
      },
      {
        step: 'Step 2 • Run a Focused Promo Push',
        action: 'Share 2–3 clear promotional posts and a direct WhatsApp/DM offer with a simple call to action.',
        outcome: 'Converts interested followers into paying customers.'
      },
      {
        step: 'Step 3 • Follow Up with Recent Enquiries',
        action: 'Respond quickly to messages and invite past buyers back with a timely reminder.',
        outcome: 'Recovers warm leads and boosts near-term sales.'
      }
    ],
    'Attract new customers': [
      {
        step: 'Step 1 • Strengthen Local Discovery Presence',
        action: `Keep your ${profile.location} profile, hours, and photos of "${lead}" up to date.`,
        outcome: 'Helps nearby people find and trust your business.'
      },
      {
        step: 'Step 2 • Offer a First-Visit Welcome Perk',
        action: 'Introduce a clear first-time visitor offer tailored to your target customers.',
        outcome: 'Lowers hesitation for first-time buyers.'
      },
      {
        step: 'Step 3 • Encourage Local Word-of-Mouth',
        action: 'Ask happy visitors to share a review or bring a friend on their next visit.',
        outcome: 'Drives steady local referrals.'
      }
    ],
    'Improve social media engagement': [
      {
        step: 'Step 1 • Lead with Authentic Stories & Visuals',
        action: `Show real moments behind "${lead}" at ${profile.businessName}.`,
        outcome: 'Increases saves, shares, and watch time.'
      },
      {
        step: 'Step 2 • Ask One Simple Question',
        action: 'End posts or stories with an easy choice or local question.',
        outcome: 'Encourages comments and replies.'
      },
      {
        step: 'Step 3 • Stay Consistent & Reply Warmly',
        action: 'Post on a steady weekly schedule and answer comments and DMs promptly.',
        outcome: 'Builds an active, responsive local audience.'
      }
    ],
    'Promote a new product': [
      {
        step: 'Step 1 • Tease Ahead of Launch',
        action: `Preview "${lead}" for ${profile.targetCustomers} and explain what makes it special.`,
        outcome: 'Builds curiosity before launch day.'
      },
      {
        step: 'Step 2 • Announce Clear Launch Availability',
        action: 'Publish launch details across your social channels and WhatsApp with a clear CTA.',
        outcome: 'Drives early trial and orders.'
      },
      {
        step: 'Step 3 • Share Early Reactions & Pairings',
        action: 'Highlight initial customer feedback and how to enjoy or use the product.',
        outcome: 'Sustains interest after launch week.'
      }
    ],
    'Increase repeat customers': [
      {
        step: 'Step 1 • Launch a Simple Repeat Perk',
        action: 'Reward returning customers with a clear loyalty benefit or repeat-visit offer.',
        outcome: 'Gives customers a reason to return sooner.'
      },
      {
        step: 'Step 2 • Send Helpful Weekly Reminders',
        action: `Share fresh batch updates or seasonal highlights for "${lead}".`,
        outcome: 'Keeps your business top of mind.'
      },
      {
        step: 'Step 3 • Personalize Service',
        action: 'Remember regular preferences and recommend relevant add-ons.',
        outcome: 'Builds long-term loyalty.'
      }
    ],
    'Improve local brand awareness': [
      {
        step: 'Step 1 • Clarify Your Local Identity',
        action: `Keep ${profile.businessName}'s story in ${profile.location} clear and consistent: ${profile.description}`,
        outcome: 'Makes your business easy to remember.'
      },
      {
        step: 'Step 2 • Show Up Regularly in Local Feeds',
        action: 'Share weekly posts featuring your space, team, and local neighborhood life.',
        outcome: 'Builds familiarity across your area.'
      },
      {
        step: 'Step 3 • Collaborate Locally & Collect Reviews',
        action: 'Team up with nearby businesses and invite satisfied customers to leave reviews.',
        outcome: 'Expands local reach organically.'
      }
    ]
  };

  return {
    goal,
    summary: `Action plan for ${profile.businessName} (${profile.category}, ${profile.location}) — Goal: ${goal}`,
    steps: map[goal] || map['Increase sales']
  };
}

function GrowthAdvisorView({ profile, products, geminiApiKey, notify }) {
  const [goal, setGoal] = useState('Increase sales');
  const [plan, setPlan] = useState(() => createGrowthPlan('Increase sales', profile, products));
  const [loading, setLoading] = useState(false);
  const [modeNote, setModeNote] = useState('Simulated AI Demo Action Plan');

  useEffect(() => {
    setPlan(createGrowthPlan(goal, profile, products));
  }, [goal, profile, products]);

  const handleGeneratePlan = async (e) => {
    e.preventDefault();
    setLoading(true);
    const prodList = products.map((p) => `${p.name} (₹${p.price})`).join(', ');
    const prompt = `Create a 3-step marketing action plan for "${profile.businessName}" (${profile.category}, ${profile.location}).
Goal: ${goal}
Products: ${prodList || profile.productsSummary}
Target customers: ${profile.targetCustomers}
Description: ${profile.description}
Return JSON with keys: goal, summary, steps (array of 3 objects with step, action, outcome).`;

    const schema = {
      type: 'OBJECT',
      properties: {
        goal: { type: 'STRING' },
        summary: { type: 'STRING' },
        steps: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              step: { type: 'STRING' },
              action: { type: 'STRING' },
              outcome: { type: 'STRING' }
            },
            required: ['step', 'action', 'outcome']
          }
        }
      },
      required: ['goal', 'summary', 'steps']
    };

    const res = await generateWithGeminiOrDemo({
      apiKey: geminiApiKey,
      prompt,
      systemInstruction: 'You provide practical small-business growth steps.',
      responseSchema: schema,
      demoBuilder: () => createGrowthPlan(goal, profile, products)
    });

    setPlan(res.data);
    setModeNote(res.note);
    setLoading(false);
    notify(
      res.mode === 'live'
        ? 'Generated live action plan via Gemini API'
        : 'Generated Simulated AI Demo action plan'
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
          09 • AI Growth Advisor
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12261C] mt-1">
          AI Growth Advisor
        </h2>
        <p className="text-sm text-[#3F6250] mt-0.5">
          Choose a business goal to generate a clear action plan using {profile.businessName}&apos;s
          profile and products.
        </p>
      </div>

      <form
        onSubmit={handleGeneratePlan}
        className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-3xl p-5 sm:p-6 space-y-4"
      >
        <label className="block text-xs font-bold uppercase text-[#12261C]">
          Select Business Goal
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {GOALS.map((g) => {
            const active = goal === g;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setGoal(g)}
                className={`px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-semibold border transition ${
                  active
                    ? 'bg-[#1B4332] text-[#F6F1E7] border-[#1B4332]'
                    : 'bg-[#F6F1E7] text-[#12261C] border-[#C9BC9F] hover:bg-[#D8ECE0]'
                }`}
              >
                {g}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <span className="text-xs text-[#3F6250]">{modeNote}</span>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#12261C] text-[#F6F1E7] text-xs sm:text-sm font-semibold hover:bg-[#1B4332] transition"
          >
            <Compass className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'Generating Plan...' : 'Generate Action Plan'}
          </button>
        </div>
      </form>

      <div className="bg-[#EAE3D2] border border-[#DDD2BE] rounded-3xl p-5 sm:p-7 space-y-4">
        <div className="border-b border-[#DDD2BE] pb-3">
          <span className="text-[11px] font-bold uppercase text-[#1B4332]">{plan.goal}</span>
          <h3 className="font-serif text-xl font-bold text-[#12261C] mt-0.5">{plan.summary}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plan.steps.map((s, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#F6F1E7] border border-[#DDD2BE] flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#1B4332] block">{s.step}</span>
                <p className="text-xs sm:text-sm text-[#12261C] leading-relaxed">{s.action}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#D8ECE0]/70 text-xs text-[#12261C]">
                <strong>Expected Outcome:</strong> {s.outcome}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}