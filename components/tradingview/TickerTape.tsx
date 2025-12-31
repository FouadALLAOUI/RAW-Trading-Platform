"use client";

import { useEffect, useRef, memo } from "react";

interface TickerTapeProps {
  symbols?: string[];
  colorTheme?: "light" | "dark";
  isTransparent?: boolean;
  showSymbolLogo?: boolean;
  displayMode?: "adaptive" | "regular" | "compact";
  locale?: string;
}

const defaultSymbols = [
  "FOREXCOM:SPXUSD",
  "FOREXCOM:NSXUSD",
  "FOREXCOM:DJI",
  "FX:EURUSD",
  "FX:GBPUSD",
  "FX:USDJPY",
  "BITSTAMP:BTCUSD",
  "BITSTAMP:ETHUSD",
  "CMCMARKETS:GOLD",
  "CMCMARKETS:SILVER",
];

function TickerTapeComponent({
  symbols = defaultSymbols,
  colorTheme = "light",
  isTransparent = true,
  showSymbolLogo = true,
  displayMode = "adaptive",
  locale = "en",
}: TickerTapeProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear any existing content
    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbols: symbols.map((symbol) => ({ proName: symbol, title: symbol.split(":")[1] })),
      showSymbolLogo,
      isTransparent,
      displayMode,
      colorTheme,
      locale,
    });

    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [symbols, colorTheme, isTransparent, showSymbolLogo, displayMode, locale]);

  return (
    <div className="tradingview-widget-container">
      <div ref={containerRef} />
    </div>
  );
}

export const TickerTape = memo(TickerTapeComponent);
