"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ACCOUNT_TYPES = [
  {
    name: "Standard",
    description: "Perfect for new traders starting their journey",
    minDeposit: "$250",
    spread: "From 1.2 pips",
    leverage: "Up to 1:100",
    features: [
      "Access to 150+ instruments",
      "Basic charting tools",
      "Email support",
      "Demo account included",
      "Mobile trading app",
    ],
    popular: false,
  },
  {
    name: "Professional",
    description: "Advanced tools for experienced traders",
    minDeposit: "$10,000",
    spread: "From 0.6 pips",
    leverage: "Up to 1:200",
    features: [
      "Access to 250+ instruments",
      "Advanced charting & indicators",
      "Priority 24/5 support",
      "Personal account manager",
      "VPS hosting included",
      "API access",
    ],
    popular: true,
  },
  {
    name: "Institutional",
    description: "White-glove service for funds & institutions",
    minDeposit: "$100,000",
    spread: "From 0.0 pips",
    leverage: "Custom",
    features: [
      "All 300+ instruments",
      "Raw spreads + commission",
      "Dedicated relationship manager",
      "Custom liquidity pools",
      "Co-location options",
      "FIX API connectivity",
      "Prime brokerage services",
    ],
    popular: false,
  },
];

const INSTRUMENT_CATEGORIES = [
  {
    name: "Forex",
    count: 68,
    description: "Major, minor, and exotic currency pairs",
    examples: ["EUR/USD", "GBP/USD", "USD/JPY", "AUD/USD", "USD/CHF"],
    icon: "💱",
  },
  {
    name: "Cryptocurrencies",
    count: 36,
    description: "Trade the digital asset revolution",
    examples: ["BTC/USD", "ETH/USD", "SOL/USD", "XRP/USD", "ADA/USD"],
    icon: "₿",
  },
  {
    name: "Indices",
    count: 18,
    description: "Global stock market indices",
    examples: ["S&P 500", "NASDAQ 100", "DAX 40", "FTSE 100", "Nikkei 225"],
    icon: "📊",
  },
  {
    name: "Commodities",
    count: 24,
    description: "Precious metals, energy, and agriculture",
    examples: ["Gold", "Silver", "Crude Oil", "Natural Gas", "Copper"],
    icon: "🛢️",
  },
  {
    name: "Stocks",
    count: 120,
    description: "Trade shares of leading companies",
    examples: ["Apple", "Tesla", "Amazon", "Microsoft", "Google"],
    icon: "📈",
  },
];

const PLATFORM_FEATURES = [
  {
    title: "Ultra-Fast Execution",
    description: "Average execution speed under 45ms with 99.9% fill rate",
    detail: "Direct market access to tier-1 liquidity providers",
    icon: "⚡",
  },
  {
    title: "Advanced Risk Management",
    description: "Protect your capital with sophisticated risk tools",
    detail: "Stop-loss, take-profit, trailing stops, and guaranteed stops",
    icon: "🛡️",
  },
  {
    title: "Real-Time Analytics",
    description: "Make informed decisions with live market data",
    detail: "Technical indicators, sentiment analysis, and economic calendar",
    icon: "📉",
  },
  {
    title: "Mobile Trading",
    description: "Trade on the go with our native mobile apps",
    detail: "Full functionality on iOS and Android devices",
    icon: "📱",
  },
  {
    title: "Automated Trading",
    description: "Deploy algorithmic strategies with our API",
    detail: "REST and WebSocket APIs with FIX protocol support",
    icon: "🤖",
  },
  {
    title: "24/5 Expert Support",
    description: "Get help when you need it from trading professionals",
    detail: "Live chat, phone, and email support in 12 languages",
    icon: "🎧",
  },
];

const TRADING_CONDITIONS = [
  { label: "Minimum Spread", value: "0.0 pips", note: "On major pairs" },
  { label: "Max Leverage", value: "1:200", note: "Varies by instrument" },
  { label: "Execution Speed", value: "< 45ms", note: "Average fill time" },
  { label: "Trading Hours", value: "24/5", note: "Sunday 5PM - Friday 5PM ET" },
  { label: "Minimum Trade", value: "0.01 lots", note: "Micro lot trading" },
  { label: "Deposit Methods", value: "10+", note: "Bank, card, crypto, e-wallets" },
];

const GETTING_STARTED_STEPS = [
  {
    step: 1,
    title: "Create Account",
    description: "Sign up in minutes with our streamlined registration process",
    action: "Quick verification with government ID",
  },
  {
    step: 2,
    title: "Fund Your Account",
    description: "Deposit using your preferred payment method",
    action: "Instant deposits via card or e-wallet",
  },
  {
    step: 3,
    title: "Explore Markets",
    description: "Browse instruments and analyze opportunities",
    action: "Use our charting tools and market analysis",
  },
  {
    step: 4,
    title: "Start Trading",
    description: "Execute your first trade with confidence",
    action: "Risk-free practice on demo account available",
  },
];

const FAQ_ITEMS = [
  {
    question: "What is the minimum deposit to start trading?",
    answer:
      "The minimum deposit for a Standard account is $250. However, we recommend starting with an amount you're comfortable with and can afford to risk. Professional accounts require $10,000 minimum.",
  },
  {
    question: "How long does account verification take?",
    answer:
      "Most accounts are verified within 24 hours. We require a government-issued ID and proof of address. Some documents may be verified instantly using our automated system.",
  },
  {
    question: "What trading platforms do you support?",
    answer:
      "We offer our proprietary RAW Trading platform (web and mobile), plus integration with MetaTrader 4 and MetaTrader 5. API access is available for algorithmic traders.",
  },
  {
    question: "Are my funds safe?",
    answer:
      "Client funds are held in segregated accounts at tier-1 banks. We are regulated by multiple financial authorities and maintain comprehensive insurance coverage.",
  },
  {
    question: "Do you offer a demo account?",
    answer:
      "Yes! Every account comes with a free demo account loaded with $100,000 in virtual funds. Practice risk-free before trading with real money.",
  },
  {
    question: "What are your customer support hours?",
    answer:
      "Our support team is available 24/5 during market hours. Professional and Institutional clients have access to dedicated relationship managers available around the clock.",
  },
];

const LIVE_PRICES = [
  { symbol: "EUR/USD", price: 1.0842, change: 0.12 },
  { symbol: "GBP/USD", price: 1.2631, change: -0.05 },
  { symbol: "BTC/USD", price: 98234, change: 1.91 },
  { symbol: "XAU/USD", price: 2421.4, change: 0.21 },
  { symbol: "NAS100", price: 17894.2, change: 0.44 },
];

export default function TradingPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [prices, setPrices] = useState(LIVE_PRICES);

  // Simulate live price updates
  useState(() => {
    const interval = setInterval(() => {
      setPrices((prev) =>
        prev.map((item) => {
          const drift = (Math.random() - 0.5) * 0.1;
          return {
            ...item,
            price: Number((item.price * (1 + drift / 100)).toFixed(item.price > 100 ? 1 : 4)),
            change: Number((item.change + drift).toFixed(2)),
          };
        })
      );
    }, 2000);
    return () => clearInterval(interval);
  });

  return (
    <div className="space-y-12 pb-20">
      {/* Live Price Ticker */}
      <div className="overflow-hidden rounded-2xl border border-white/70 bg-white/60 backdrop-blur-xl">
        <div className="flex animate-marquee items-center gap-8 px-6 py-3">
          {[...prices, ...prices].map((item, idx) => (
            <div key={`${item.symbol}-${idx}`} className="flex items-center gap-3 whitespace-nowrap">
              <span className="text-sm font-semibold text-zinc-900">{item.symbol}</span>
              <span className="text-sm text-zinc-600">
                {item.price.toLocaleString("en-US", { minimumFractionDigits: item.price > 100 ? 1 : 4 })}
              </span>
              <span className={cn("text-xs font-medium", item.change >= 0 ? "text-emerald-600" : "text-red-500")}>
                {item.change >= 0 ? "+" : ""}
                {item.change}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section className="rounded-3xl border border-white/70 bg-white/80 p-10 text-center shadow-[0_12px_45px_rgba(15,23,42,0.07)] backdrop-blur-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-500">Start Your Trading Journey</p>
        <h1 className="mt-4 text-4xl font-bold text-zinc-900 md:text-5xl">
          Trade Global Markets
          <br />
          <span className="text-zinc-500">With Confidence</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600">
          Access 250+ instruments across forex, crypto, indices, and commodities. Professional-grade tools, transparent
          pricing, and lightning-fast execution.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" className="rounded-full px-8" asChild>
            <a href="/register">Open Live Account</a>
          </Button>
          <Button variant="outline" size="lg" className="rounded-full px-8" asChild>
            <a href="/register">Try Demo Account</a>
          </Button>
        </div>
        <p className="mt-4 text-xs text-zinc-500">No commitment required • $100,000 virtual funds • Full platform access</p>
      </section>

      {/* Account Types */}
      <section id="accounts">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-500">Account Types</p>
          <h2 className="mt-2 text-3xl font-bold text-zinc-900">Choose Your Trading Account</h2>
          <p className="mt-2 text-zinc-600">Select the account that matches your trading style and experience</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {ACCOUNT_TYPES.map((account) => (
            <Card
              key={account.name}
              className={cn(
                "relative overflow-hidden rounded-3xl border-white/70 bg-white/80 backdrop-blur-xl",
                account.popular && "ring-2 ring-blue-500"
              )}
            >
              {account.popular && (
                <div className="absolute right-4 top-4 rounded-full bg-blue-500 px-3 py-1 text-xs font-semibold text-white">
                  Most Popular
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{account.name}</CardTitle>
                <CardDescription>{account.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Min. Deposit</span>
                    <span className="font-semibold text-zinc-900">{account.minDeposit}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Spreads</span>
                    <span className="font-semibold text-zinc-900">{account.spread}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Leverage</span>
                    <span className="font-semibold text-zinc-900">{account.leverage}</span>
                  </div>
                </div>
                <ul className="space-y-2">
                  {account.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-zinc-600">
                      <span className="mt-0.5 text-emerald-500">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full rounded-full" variant={account.popular ? "default" : "outline"} asChild>
                  <a href="/register">Get Started</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Instruments */}
      <section id="instruments" className="rounded-3xl border border-white/70 bg-white/80 p-10 backdrop-blur-xl">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-500">Tradable Instruments</p>
          <h2 className="mt-2 text-3xl font-bold text-zinc-900">250+ Markets at Your Fingertips</h2>
          <p className="mt-2 text-zinc-600">Diversify your portfolio across multiple asset classes</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {INSTRUMENT_CATEGORIES.map((category) => (
            <Card
              key={category.name}
              className="rounded-2xl border-white/70 bg-gradient-to-br from-white to-zinc-50/50 backdrop-blur-xl transition-transform hover:scale-[1.02]"
            >
              <CardHeader className="pb-2">
                <div className="text-3xl">{category.icon}</div>
                <CardTitle className="text-lg">{category.name}</CardTitle>
                <CardDescription className="text-xs">{category.count} instruments</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-xs text-zinc-500">{category.description}</p>
                <div className="flex flex-wrap gap-1">
                  {category.examples.slice(0, 3).map((ex) => (
                    <span key={ex} className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-600">
                      {ex}
                    </span>
                  ))}
                  {category.examples.length > 3 && (
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-400">
                      +{category.examples.length - 3} more
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Platform Features */}
      <section id="platform">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-500">Platform Features</p>
          <h2 className="mt-2 text-3xl font-bold text-zinc-900">Professional Tools for Every Trader</h2>
          <p className="mt-2 text-zinc-600">Everything you need to analyze, execute, and manage your trades</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PLATFORM_FEATURES.map((feature) => (
            <Card key={feature.title} className="rounded-2xl border-white/70 bg-white/80 backdrop-blur-xl">
              <CardHeader>
                <div className="mb-2 text-3xl">{feature.icon}</div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-zinc-500">{feature.detail}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Trading Conditions */}
      <section className="rounded-3xl border border-white/70 bg-zinc-900 p-10 text-white">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-400">Trading Conditions</p>
          <h2 className="mt-2 text-3xl font-bold">Competitive Pricing & Execution</h2>
          <p className="mt-2 text-zinc-400">Transparent conditions with no hidden fees</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TRADING_CONDITIONS.map((condition) => (
            <div key={condition.label} className="rounded-2xl bg-white/5 p-6 text-center backdrop-blur-sm">
              <p className="text-3xl font-bold text-white">{condition.value}</p>
              <p className="mt-1 text-sm font-semibold text-zinc-300">{condition.label}</p>
              <p className="mt-1 text-xs text-zinc-500">{condition.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Getting Started */}
      <section id="start">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-500">Getting Started</p>
          <h2 className="mt-2 text-3xl font-bold text-zinc-900">Start Trading in 4 Simple Steps</h2>
          <p className="mt-2 text-zinc-600">From sign-up to your first trade in minutes</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {GETTING_STARTED_STEPS.map((item) => (
            <Card key={item.step} className="relative rounded-2xl border-white/70 bg-white/80 backdrop-blur-xl">
              <div className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 text-sm font-bold text-white">
                {item.step}
              </div>
              <CardHeader className="pt-8">
                <CardTitle className="text-lg">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-zinc-500">{item.action}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="rounded-3xl border border-white/70 bg-white/80 p-10 backdrop-blur-xl">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-500">FAQ</p>
          <h2 className="mt-2 text-3xl font-bold text-zinc-900">Frequently Asked Questions</h2>
          <p className="mt-2 text-zinc-600">Quick answers to common questions about trading with RAW</p>
        </div>
        <div className="mx-auto max-w-3xl space-y-3">
          {FAQ_ITEMS.map((faq, index) => (
            <div key={index} className="rounded-2xl border border-zinc-100 bg-white/80">
              <button
                type="button"
                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                className="flex w-full items-center justify-between px-6 py-4 text-left"
              >
                <span className="text-sm font-semibold text-zinc-900">{faq.question}</span>
                <span
                  className={cn(
                    "ml-4 text-xl text-zinc-400 transition-transform",
                    expandedFaq === index && "rotate-45"
                  )}
                >
                  +
                </span>
              </button>
              {expandedFaq === index && (
                <div className="border-t border-zinc-100 px-6 py-4">
                  <p className="text-sm text-zinc-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="rounded-3xl border border-white/70 bg-gradient-to-r from-blue-500 to-blue-600 p-10 text-center text-white">
        <h2 className="text-3xl font-bold">Ready to Start Trading?</h2>
        <p className="mx-auto mt-4 max-w-xl text-blue-100">
          Join thousands of traders who trust RAW Trading for transparent pricing, fast execution, and professional
          support.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" className="rounded-full bg-white px-8 text-blue-600 hover:bg-zinc-100" asChild>
            <a href="/register">Create Free Account</a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full border-white/50 px-8 text-white hover:bg-white/10"
            asChild
          >
            <a href="/workspace">Access Workspace</a>
          </Button>
        </div>
        <p className="mt-4 text-xs text-blue-200">
          Risk Warning: Trading involves significant risk. Only trade with money you can afford to lose.
        </p>
      </section>
    </div>
  );
}
