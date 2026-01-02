import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MarketSummary, MiniChart, TopStories, TechnicalAnalysis, AdvancedChart } from "@/components/tradingview";

const heroMetrics = [
  { label: "Avg. execution", value: "2.1 ms", detail: "Cross-exchange routing" },
  { label: "Markets monitored", value: "180+", detail: "FX, indices, metals" },
  { label: "Platform uptime", value: "99.995%", detail: "Redundant secure infra" },
  { label: "Latency insights", value: "Live", detail: "Per venue telemetry" },
];

const featureHighlights = [
  {
    title: "Fast execution engine",
    copy: "Institutional-grade routing built for sub-2ms order placement even during volatile sessions.",
    metric: "4 global liquidity hubs",
  },
  {
    title: "Advanced analytics",
    copy: "Multi-timeframe analytics, order flow replay, and customizable risk dashboards for every desk.",
    metric: "45+ precision widgets",
  },
  {
    title: "Secure infrastructure",
    copy: "Encrypted data pipelines, SOC 2 controls, and continuous monitoring safeguard capital 24/7.",
    metric: "Zero-compromise security",
  },
];

const marketCoverage = [
  "Major FX pairs + crosses",
  "Commodities (energy + metals)",
  "Global indices & futures",
  "Digital assets with custody partners",
];

const reviews = [
  {
    quote: "RAW keeps latency predictable, which translates to real P&L gains for our desk.",
    author: "Delphine M. — Head of FX Trading",
  },
  {
    quote: "The transparency in post-trade analytics is unmatched and makes compliance reviews painless.",
    author: "Victor R. — Portfolio Manager",
  },
];

export default function DashboardPage() {
  return (
    <>
      <section
        id="home"
        className="grid gap-10 rounded-3xl border border-white/60 bg-white/80 p-10 shadow-[0_35px_120px_-45px_rgba(15,23,42,0.5)] backdrop-blur"
      >
        <div className="space-y-6">
          <span className="text-xs font-semibold uppercase tracking-[0.45em] text-blue-500">RAW Dashboard</span>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-5xl">
            The professional trading experience built for performance, transparency, and reliability.
          </h1>
          <p className="max-w-3xl text-lg text-zinc-600">
            RAW unifies trading, risk, and analytics in one responsive dashboard. Execute with confidence, audit every
            decision, and keep your team aligned from market open to post-settlement.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" asChild>
              <a href="/workspace">Go to Workspace</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/trading">Start Trading</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/markets">View Markets</a>
            </Button>
            <Button size="lg" variant="subtle" asChild>
              <a href="/performance">Analyze Performance</a>
            </Button>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {heroMetrics.map((metric) => (
            <Card key={metric.label} className="bg-white/90">
              <CardHeader className="pb-2">
                <CardDescription>{metric.label}</CardDescription>
                <CardTitle className="text-3xl">{metric.value}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-zinc-500">{metric.detail}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="about" className="grid gap-8 md:grid-cols-[2fr,1.1fr]">
        <Card className="bg-white/90">
          <CardHeader>
            <CardTitle>Why RAW exists</CardTitle>
            <CardDescription>Mission & value proposition</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-zinc-600">
            <p>
              RAW is crafted for professional traders who expect deterministic performance, audit-ready transparency,
              and infrastructure that never blinks. Every workflow is tuned to remove latency from decision-making and to
              surface risk signals before they become costly.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-sm">
              <li>Unified blotter, OMS, and analytics layered over low-latency market data.</li>
              <li>Real-time P&L attribution and exposure breakdowns with downloadable evidence.</li>
              <li>Regulatory-grade logging with instant export to your compliance vault.</li>
            </ul>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-indigo-600 to-blue-500 text-white">
          <CardHeader>
            <CardTitle>Post-Authentication Flow</CardTitle>
            <CardDescription className="text-white/80">Seamless handoff into the Dashboard</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-white/90">
            <p>
              Successful logins or registrations immediately route users to the RAW Dashboard home. There they land inside
              their personalized workspace with live market data, watchlists, and outstanding tasks.
            </p>
            <p>Session state, risk preferences, and last-viewed analytics load automatically, so no time is lost.</p>
          </CardContent>
        </Card>
      </section>

      <section id="trading" className="space-y-6">
        <div className="flex flex-col gap-3 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-blue-500">Trading Infrastructure</p>
          <h2 className="text-3xl font-semibold text-zinc-900">Highlights engineered for professionals</h2>
          <p className="text-base text-zinc-600">
            From execution velocity to analytics depth, RAW surfaces the levers that drive confident decisions.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featureHighlights.map((feature) => (
            <Card key={feature.title} className="bg-white/90">
              <CardHeader>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.metric}</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-zinc-600">{feature.copy}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="markets" className="grid gap-8 rounded-3xl border border-white/60 bg-white/80 p-10 lg:grid-cols-2">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.4em] text-blue-500">Market Reach</p>
          <h2 className="text-3xl font-semibold text-zinc-900">One dashboard, every major venue</h2>
          <p className="text-base text-zinc-600">
            Connect to tier-one liquidity pools, curated OTC desks, and regulated digital asset venues. RAW keeps market depth
            synchronized and surfaces actionable flows across asset classes.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <a href="/markets">View Live Markets</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/screener">Stock Screener</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/calendar">Economic Calendar</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/news">Market News</a>
            </Button>
          </div>
        </div>
        <Card className="bg-slate-900 text-white">
          <CardHeader>
            <CardTitle>Coverage snapshot</CardTitle>
            <CardDescription className="text-white/70">Continuously expanding roster</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm text-white/85">
              {marketCoverage.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* TradingView Market Summary Widget */}
      <section className="space-y-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-blue-500">Live Markets</p>
          <h2 className="text-3xl font-semibold text-zinc-900">Real-Time Market Data</h2>
          <p className="mt-2 text-base text-zinc-600">
            Monitor forex, crypto, indices, and commodities with live TradingView data.
          </p>
        </div>
        <Card className="overflow-hidden rounded-3xl border-white/70 bg-white/80 backdrop-blur-xl">
          <CardContent className="p-0">
            <MarketSummary height={450} colorTheme="light" />
          </CardContent>
        </Card>
      </section>

      {/* TradingView Advanced Chart */}
      <section className="space-y-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-blue-500">Professional Charts</p>
          <h2 className="text-3xl font-semibold text-zinc-900">Advanced Trading Chart</h2>
          <p className="mt-2 text-base text-zinc-600">
            Full-featured interactive chart with technical indicators, drawing tools, and real-time data.
          </p>
        </div>
        <Card className="overflow-hidden rounded-3xl border-white/70 bg-white/80 backdrop-blur-xl">
          <CardContent className="p-0">
            <div className="h-[600px]">
              <AdvancedChart 
                symbol="FX:EURUSD" 
                height={600} 
                colorTheme="light" 
                interval="60"
                allowSymbolChange={true}
                hideTopToolbar={false}
                hideSideToolbar={false}
                withdateranges={true}
                details={true}
                calendar={true}
                studies={["RSI@tv-basicstudies", "MASimple@tv-basicstudies"]}
              />
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Mini Charts Grid */}
      <section className="space-y-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-blue-500">Quick Overview</p>
          <h2 className="text-3xl font-semibold text-zinc-900">Popular Instruments</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="overflow-hidden rounded-2xl border-white/70 bg-white/80 backdrop-blur-xl">
            <CardContent className="p-0">
              <MiniChart symbol="FX:EURUSD" height={200} colorTheme="light" isTransparent={true} />
            </CardContent>
          </Card>
          <Card className="overflow-hidden rounded-2xl border-white/70 bg-white/80 backdrop-blur-xl">
            <CardContent className="p-0">
              <MiniChart symbol="BITSTAMP:BTCUSD" height={200} colorTheme="light" isTransparent={true} />
            </CardContent>
          </Card>
          <Card className="overflow-hidden rounded-2xl border-white/70 bg-white/80 backdrop-blur-xl">
            <CardContent className="p-0">
              <MiniChart symbol="FOREXCOM:SPXUSD" height={200} colorTheme="light" isTransparent={true} />
            </CardContent>
          </Card>
          <Card className="overflow-hidden rounded-2xl border-white/70 bg-white/80 backdrop-blur-xl">
            <CardContent className="p-0">
              <MiniChart symbol="TVC:GOLD" height={200} colorTheme="light" isTransparent={true} />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Technical Analysis & News */}
      <section className="grid gap-8 lg:grid-cols-2">
        <Card className="overflow-hidden rounded-3xl border-white/70 bg-white/80 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-xl">📊</span>
              Technical Analysis
            </CardTitle>
            <CardDescription>EUR/USD Buy/Sell/Hold Ratings</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <TechnicalAnalysis symbol="FX:EURUSD" height={350} colorTheme="light" isTransparent={true} />
          </CardContent>
        </Card>
        <Card className="overflow-hidden rounded-3xl border-white/70 bg-white/80 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-xl">📰</span>
              Market News
            </CardTitle>
            <CardDescription>Latest market stories and analysis</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <TopStories height={350} colorTheme="light" isTransparent={true} />
          </CardContent>
        </Card>
      </section>

      <section id="reviews" className="space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-blue-500">Reviews</p>
          <h2 className="text-3xl font-semibold text-zinc-900">Trusted by desks worldwide</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((review) => (
            <Card key={review.author} className="bg-white">
              <CardContent className="space-y-4 px-6 py-8">
                <p className="text-lg text-zinc-800">“{review.quote}”</p>
                <p className="text-sm font-medium text-zinc-500">{review.author}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="pricing" className="grid gap-8 rounded-3xl border border-white/70 bg-white/80 p-8 md:grid-cols-2">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.4em] text-blue-500">Pricing</p>
          <h2 className="text-3xl font-semibold text-zinc-900">Transparent, usage-based plans</h2>
          <p className="text-base text-zinc-600">
            RAW aligns fees with trading volume so you scale without friction. Institutional onboarding includes white-glove
            migration, dedicated success engineers, and optional co-location assistance.
          </p>
        </div>
        <Card className="bg-zinc-900 text-white">
          <CardHeader>
            <CardTitle>RAW Pro</CardTitle>
            <CardDescription className="text-white/80">From $299 / desk / month</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-white/80">
            <p>Includes 5 live workspaces, analytics archive, and dedicated uptime reporting.</p>
            <p>Add automated strategy hosting, regulatory add-ons, or raw data firehoses whenever you are ready.</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full" variant="outline">
              Talk to Sales
            </Button>
          </CardFooter>
        </Card>
      </section>

      <section id="support" className="grid gap-6 md:grid-cols-2">
        <Card className="bg-white/90">
          <CardHeader>
            <CardTitle>Support</CardTitle>
            <CardDescription>24/5 trading desk coverage</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-zinc-600">
            <p>Specialists in London, New York, and Singapore keep you covered across sessions.</p>
            <p>Escalations reach engineering in under 5 minutes with full telemetry attached.</p>
          </CardContent>
        </Card>
        <Card className="bg-white/90">
          <CardHeader>
            <CardTitle>Contact</CardTitle>
            <CardDescription>We respond within one business day</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-zinc-600">
            <p>Email: support@rawtrading.io</p>
            <p>Phone: +1 (212) 555-0179</p>
            <p>HQ: 245 Park Ave, 39th Floor, New York, NY</p>
          </CardContent>
        </Card>
      </section>

      <section id="auth" className="space-y-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-blue-500">Secure Access</p>
          <h2 className="text-3xl font-semibold text-zinc-900">Login or register to reach the RAW Dashboard</h2>
          <p className="mt-3 text-base text-zinc-600">
            Authenticated users are routed directly to the dashboard home, complete with live widgets and saved layouts.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Welcome back to RAW</CardTitle>
              <CardDescription>Access your trading dashboard and manage your investments securely.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-zinc-600">
                  Ready to execute? Head to the dedicated <strong>Login</strong> page to authenticate with multi-session
                  support.
                </p>
                <Button asChild className="w-full">
                  <a href="/login">Go to Login</a>
                </Button>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Join RAW Trading Platform</CardTitle>
              <CardDescription>Create your account and start trading with confidence on a professional-grade platform.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-zinc-600">
                  Registration is handled on a dedicated onboarding surface so you can review compliance docs without
                  distractions.
                </p>
                <Button asChild className="w-full" variant="outline">
                  <a href="/register">Go to Registration</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
