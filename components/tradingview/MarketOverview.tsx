"use client";

import { useEffect, useRef, memo, useMemo } from "react";

interface MarketOverviewProps {
  width?: number | string;
  height?: number | string;
  colorTheme?: "light" | "dark";
  isTransparent?: boolean;
  showSymbolLogo?: boolean;
  showFloatingTooltip?: boolean;
  dateRange?: "1D" | "1M" | "3M" | "12M" | "60M" | "ALL";
  locale?: string;
}

const defaultTabs = [
  {
    title: "Indices",
    symbols: [
      { s: "FOREXCOM:SPXUSD", d: "S&P 500" },
      { s: "FOREXCOM:NSXUSD", d: "US 100" },
      { s: "FOREXCOM:DJI", d: "Dow 30" },
      { s: "INDEX:NKY", d: "Nikkei 225" },
      { s: "INDEX:DEU40", d: "DAX Index" },
      { s: "FOREXCOM:UKXGBP", d: "UK 100" },
    ],
    originalTitle: "Indices",
  },
  {
    title: "Futures",
    symbols: [
      { s: "CME_MINI:ES1!", d: "S&P 500" },
      { s: "CME:6E1!", d: "Euro" },
      { s: "COMEX:GC1!", d: "Gold" },
      { s: "NYMEX:CL1!", d: "WTI Crude Oil" },
      { s: "NYMEX:NG1!", d: "Natural Gas" },
      { s: "CBOT:ZC1!", d: "Corn" },
    ],
    originalTitle: "Futures",
  },
  {
    title: "Bonds",
    symbols: [
      { s: "CBOT:ZB1!", d: "T-Bond" },
      { s: "CBOT:UB1!", d: "Ultra T-Bond" },
      { s: "EUREX:FGBL1!", d: "Euro Bund" },
      { s: "EUREX:FBTP1!", d: "Euro BTP" },
      { s: "EUREX:FGBM1!", d: "Euro BOBL" },
    ],
    originalTitle: "Bonds",
  },
  {
    title: "Forex",
    symbols: [
      { s: "FX:EURUSD", d: "EUR/USD" },
      { s: "FX:GBPUSD", d: "GBP/USD" },
      { s: "FX:USDJPY", d: "USD/JPY" },
      { s: "FX:USDCHF", d: "USD/CHF" },
      { s: "FX:AUDUSD", d: "AUD/USD" },
      { s: "FX:USDCAD", d: "USD/CAD" },
    ],
    originalTitle: "Forex",
  },
];

function MarketOverviewComponent({
  width = "100%",
  height = 500,
  colorTheme = "light",
  isTransparent = false,
  showSymbolLogo = true,
  showFloatingTooltip = false,
  dateRange = "12M",
  locale = "en",
}: MarketOverviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptLoadedRef = useRef(false);

  const configString = useMemo(() => JSON.stringify({
    colorTheme,
    dateRange: "12M",
    showSymbolLogo: true,
    isTransparent: false,
    showFloatingTooltip: false,
    locale: "en",
    width: "100%",
    height: "100%",
    plotLineColorGrowing: "rgba(41, 98, 255, 1)",
    plotLineColorFalling: "rgba(41, 98, 255, 1)",
    gridLineColor: "rgba(240, 243, 250, 0)",
    scaleFontColor: colorTheme === "light" ? "rgba(106, 109, 120, 1)" : "rgba(209, 212, 220, 1)",
    belowLineFillColorGrowing: "rgba(41, 98, 255, 0.12)",
    belowLineFillColorFalling: "rgba(41, 98, 255, 0.12)",
    belowLineFillColorGrowingBottom: "rgba(41, 98, 255, 0)",
    belowLineFillColorFallingBottom: "rgba(41, 98, 255, 0)",
    symbolActiveColor: "rgba(41, 98, 255, 0.12)",
    tabs: defaultTabs,
  }), [colorTheme]); // Only essential props

  useEffect(() => {
    if (!containerRef.current || scriptLoadedRef.current) return;

    scriptLoadedRef.current = true;
    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js";
    script.async = true;
    script.innerHTML = configString;

    containerRef.current.appendChild(script);

    return () => {
      scriptLoadedRef.current = false;
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [configString]);

  return (
    <div className="tradingview-widget-container" style={{ width, height }}>
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}

export const MarketOverview = memo(MarketOverviewComponent);
