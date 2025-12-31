"use client";

import { useEffect, useRef, memo } from "react";

interface CryptoScreenerProps {
  width?: number | string;
  height?: number | string;
  colorTheme?: "light" | "dark";
  defaultColumn?: "overview" | "performance" | "oscillators" | "moving_averages";
  screener_type?: "crypto_mkt";
  displayCurrency?: "USD" | "BTC";
  locale?: string;
}

function CryptoScreenerComponent({
  width = "100%",
  height = 500,
  colorTheme = "light",
  defaultColumn = "overview",
  screener_type = "crypto_mkt",
  displayCurrency = "USD",
  locale = "en",
}: CryptoScreenerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-screener.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      width: "100%",
      height: "100%",
      colorTheme,
      defaultColumn,
      screener_type,
      displayCurrency,
      locale,
    });

    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [colorTheme, defaultColumn, screener_type, displayCurrency, locale]);

  return (
    <div className="tradingview-widget-container" style={{ width, height }}>
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}

export const CryptoScreener = memo(CryptoScreenerComponent);
