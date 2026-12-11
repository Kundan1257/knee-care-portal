import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

// 1. Define clean type specifications for your visual interface display metrics
interface RegionalUIConfig {
  currencyCode: string;
  currencySymbol: string;
  displayAmount: number;
  badgeText: string;
}

// 2. Strict mapping based directly on your subscription price metrics screenshot
// Secure frontend display data only — no payment link variables or API secret keys exist here
const DISPLAY_REGISTRY: Record<string, RegionalUIConfig> = {
  IN: { currencyCode: 'INR', currencySymbol: '₹', displayAmount: 499.00, badgeText: 'South Asia Local Gateway Active' },
  US: { currencyCode: 'USD', currencySymbol: '$', displayAmount: 9.99,   badgeText: 'United States Local Gateway Active' },
  GB: { currencyCode: 'USD', currencySymbol: '$', displayAmount: 9.99,   badgeText: 'United Kingdom Local Gateway Active' },
  EU: { currencyCode: 'EUR', currencySymbol: '€', displayAmount: 9.99,   badgeText: 'Europe Local Gateway Active' },
  DEFAULT: { currencyCode: 'USD', currencySymbol: '$', displayAmount: 9.99, badgeText: 'International Payment Gateway Active' }
};

interface PaymentPageProps {
  onBackHome: () => void;
}

export default function PaymentPage({ onBackHome }: PaymentPageProps) {
  const navigate = useNavigate();
  const [billing, setBilling] = useState<RegionalUIConfig>(DISPLAY_REGISTRY.DEFAULT);
  const [isResolving, setIsResolving] = useState<boolean>(true);

    useEffect(() => {
    // 3. AUTOMATED SINGLE-REGION LOCALE DETECTOR WITH URL PARAMETER TESTING HOOK
    try {
      // 📡 URL EXTRACTION PASS: Intercept direct address bar entries for testing configurations cleanly
      const queryParameters = new URLSearchParams(window.location.search);
      const urlForcedRegion = queryParameters.get("region")?.toUpperCase() || queryParameters.get("locale")?.toUpperCase();
      
      const systemLocale = navigator.language || 'en-US';
      const cleanLocale = systemLocale.toUpperCase();

      // 🌐 MULTI-REGION EVALUATION ENGINE LOOP (PRIORITIZES ADDRESS BAR TESTING INJECTION)
      if (urlForcedRegion === "IN" || cleanLocale.includes('-IN') || cleanLocale.includes('HI')) {
        setBilling((DISPLAY_REGISTRY as any).IN || DISPLAY_REGISTRY.DEFAULT); // Sets display text grid to ₹499 INR
      } else if (urlForcedRegion === "GB" || cleanLocale.includes('-GB')) {
        setBilling(DISPLAY_REGISTRY.GB); // Sets display text grid to $9.99 USD via GB profile
      } else if (urlForcedRegion === "EU" || cleanLocale.includes('DE') || cleanLocale.includes('FR') || cleanLocale.includes('IT') || cleanLocale.includes('ES')) {
        setBilling(DISPLAY_REGISTRY.EU); // Sets display text grid to €9.99 EUR
      } else {
        setBilling(DISPLAY_REGISTRY.US); // Defaults to $9.99 USD for global target traffic
      }
    } catch (error) {
      console.error("Automated geographic UI locale selection failure:", error);
      setBilling(DISPLAY_REGISTRY.DEFAULT);
    } finally {
      setIsResolving(false);

    }
  }, []);

            // 💳 OFFICIAL MULTI-REGION HOSTED PAYMENT PAGES LINK GATEWAY
  const handleCheckoutSubmission = () => {
    try {
      console.log(`Forwarding localized contract to payment engine: ${billing.currencyCode}`);
      alert("Securely initializing your pre-configured Razorpay checkout pipeline...");

            // 🌐 MAP YOUR THREE LIVE ACTIVE RAZORPAY PAGE LINK IDS HERE EXPLICITLY:
      const pageLinkRegistry: Record<string, string> = {
        INR: "https://rzp.io/rzp/Js4vsuA3", // 🟢 Active India / APAC pricing node page
        USD: "https://rzp.io/rzp/hB9oKg0y", // 🟢 Active Global Dollar pricing node page
        EUR: "https://rzp.io/rzp/mfRJ5uvB", // 🟢 Active European Euro pricing node page
        GBP: "https://rzp.io/rzp/hB9oKg0y"  // Safely falls back onto the active Dollar pricing page
      };


      // Extract the absolute target link based on currency selection, or default safely back to USD target configuration
      const activeBaseUrl = pageLinkRegistry[billing.currencyCode || "USD"] || pageLinkRegistry.USD;
      
      let payloadAmount = 999;
      if (billing.currencyCode === 'INR') payloadAmount = 49900;
      else if (billing.currencyCode === 'USD') payloadAmount = 999;
      else if (billing.currencyCode === 'EUR') payloadAmount = 999;
      else if (billing.currencyCode === 'GBP') payloadAmount = 999;
      
      // Inject your cross-border tracking variables straight onto the secure URL address path
      const targetQueryUrl = `${activeBaseUrl}?currency=${encodeURIComponent(billing.currencyCode)}&amount=${payloadAmount}&portal=knee-care`;
      
      // Forces the active browser window viewport to jump straight onto the live merchant dashboard screen safely
      window.location.href = targetQueryUrl;

    } catch (error) {
      console.error("Payment redirect execution block failure:", error);
      alert("⚠️ Redirect Error: Unable to forward browser to your hosted payment page.");
    }
  };

  const handleBackHome = () => {
    onBackHome();
    navigate('/', { replace: true });
  };




    return (
    <div className="max-w-md mx-auto my-12 p-8 bg-white border border-gray-100 rounded-3xl shadow-2xl font-sans">
      <button
        type="button"
        onClick={handleBackHome}
        className="flex items-center gap-2 text-slate-400 hover:text-emerald-400 font-bold text-sm mb-6 cursor-pointer"
      >
        <ChevronLeft size={18} aria-hidden="true" />
        <span>Back</span>
      </button>
      <div className="mb-6">
        <span className="text-[9px] font-bold tracking-widest text-emerald-600 bg-emerald-50 border border-emerald-100 uppercase px-2.5 py-1 rounded-md">
          {billing.badgeText}
        </span>
        <h2 className="text-2xl font-black text-gray-900 tracking-tight mt-3">Complete Checkout</h2>
        <p className="text-xs text-gray-400 mt-1 font-medium">Knee Care Portal Premium Clinical Assessment Access</p>
      </div>

      {/* 🌐 INTERACTIVE GLOBAL CURRENCY SELECTOR DROPDOWN MODULE */}
      <div className="mb-6">
        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
          Select Preferred Billing Currency:
        </label>
        <select
          value={billing.currencyCode}
          onChange={(e) => {
            const selectedCurrencyTarget = e.target.value;
            if (selectedCurrencyTarget === "INR") setBilling(DISPLAY_REGISTRY.IN);
            else if (selectedCurrencyTarget === "EUR") setBilling(DISPLAY_REGISTRY.EU);
            else if (selectedCurrencyTarget === "GBP") setBilling(DISPLAY_REGISTRY.GB);
            else setBilling(DISPLAY_REGISTRY.US);
          }}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 text-xs font-semibold text-gray-700 focus:outline-none focus:border-emerald-500 cursor-pointer shadow-sm transition-all"
        >
          <option value="USD">🇺🇸 United States (USD $9.99/mo)</option>
          <option value="INR">🇮🇳 India (INR ₹499)</option>
          <option value="EUR">🇪🇺 Eurozone (EUR €9.99/mo)</option>
          <option value="GBP">🇬🇧 United Kingdom (USD $9.99/mo)</option>
        </select>
      </div>

      {/* Localized Price Card Container: Shows ONLY one specific regional currency token based on selector above */}
      <div className="p-6 bg-gray-50 border border-gray-100 rounded-2xl mb-8 text-center">
        <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block mb-1">Total Pricing</span>
        <div className="text-5xl font-black text-gray-900 tracking-tight">
          <span className="text-3xl font-bold text-gray-900 mr-0.5">{billing.currencySymbol}</span>
          {billing.displayAmount % 1 === 0 ? billing.displayAmount : billing.displayAmount.toFixed(2)}
        </div>
        <span className="text-[10px] font-extrabold text-gray-400 tracking-widest uppercase block mt-1">
          {billing.currencyCode === 'INR' ? 'One-time' : 'Per month'} · Currency: {billing.currencyCode} via Razorpay
        </span>
      </div>

      <div className="space-y-4">
        <button 
          onClick={handleCheckoutSubmission}
          className="w-full py-4 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl tracking-widest uppercase transition-all duration-150 ease-in-out shadow-lg shadow-gray-200"
        >
          Proceed to Secure Payment
        </button>
        
        <div className="flex justify-center items-center space-x-2 pt-2 text-gray-400 font-medium text-[10px] tracking-wider uppercase">
          <svg className="w-3 h-3 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944a11.954 11.954 0 007.834 3.056 10.03 10.03 0 01-1.115 5.563 12.006 12.006 0 01-5.399 5.511l-.012.006a.75.75 0 01-.616 0l-.012-.006a12.007 12.007 0 01-5.4-5.511 10.03 10.03 0 01-1.115-5.563zm10.587 3.53a.75.75 0 10-1.06-1.06l-3.47 3.47-1.47-1.47a.75.75 0 00-1.06 1.06l2 2a.75.75 0 001.06 0l4-4z" clipRule="evenodd" />
          </svg>
          <span>256-Bit SSL Bank-Grade Encryption Standard</span>
        </div>
      </div>
    </div>
  );
};
