"use client";

import { useEffect, useRef, memo } from "react";

interface EconomicCalendarProps {
  width?: number | string;
  height?: number | string;
  colorTheme?: "light" | "dark";
  isTransparent?: boolean;
  locale?: string;
  importanceFilter?: "-1,0,1" | "0,1" | "1";
  countryFilter?: string;
  currencyFilter?: string;
}

function EconomicCalendarComponent({
  width = "100%",
  height = 500,
  colorTheme = "light",
  isTransparent = true,
  locale = "en",
  importanceFilter = "-1,0,1",
  countryFilter,
  currencyFilter,
}: EconomicCalendarProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-events.js";
    script.async = true;
    
    const config: Record<string, unknown> = {
      width: "100%",
      height: "100%",
      colorTheme,
      isTransparent,
      locale,
      importanceFilter,
    };

    if (countryFilter) config.countryFilter = countryFilter;
    if (currencyFilter) config.currencyFilter = currencyFilter;

    script.innerHTML = JSON.stringify(config);

    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [colorTheme, isTransparent, locale, importanceFilter, countryFilter, currencyFilter]);

  return (
    <div className="tradingview-widget-container" style={{ width, height }}>
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}

export const EconomicCalendar = memo(EconomicCalendarComponent);
