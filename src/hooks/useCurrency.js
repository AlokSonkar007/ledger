// src/hooks/useCurrency.js
// Fetches live exchange rates and provides a convert() function.
// All amounts in the app are stored in USD internally.
// convert(amount) returns the amount in the user's selected currency.

import { useState, useCallback, useEffect } from "react";
import { fetchForex } from "../services/marketApi";

export const CURRENCY_SYMBOLS = {
  USD: "$", EUR: "€", GBP: "£", INR: "₹",
  JPY: "¥", CAD: "C$", AUD: "A$",
};

export const CURRENCY_OPTIONS = Object.keys(CURRENCY_SYMBOLS);

export default function useCurrency() {
  const [currency, setCurrency]   = useState("USD");
  const [rates,    setRates]      = useState({ USD: 1 });
  const [ratesLoaded, setLoaded]  = useState(false);

  // Fetch rates once on mount
  useEffect(() => {
    fetchForex()
      .then((data) => {
        setRates(data.rates || { USD: 1 });
        setLoaded(true);
      })
      .catch(() => {
        // Fallback approximate rates if API fails
        setRates({ USD:1, EUR:0.92, GBP:0.79, INR:83.5, JPY:149.5, CAD:1.36, AUD:1.53 });
        setLoaded(true);
      });
  }, []);

  // Convert a USD amount to the selected currency
  const convert = useCallback((usdAmount) => {
    const rate = rates[currency] ?? 1;
    return usdAmount * rate;
  }, [currency, rates]);

  // Format a USD amount in the selected currency with symbol
  const fmt = useCallback((usdAmount, decimals) => {
    const converted = convert(usdAmount);
    const symbol = CURRENCY_SYMBOLS[currency] ?? currency + " ";

    // Auto decimals: JPY and INR don't use cents at large values
    const d = decimals !== undefined
      ? decimals
      : (currency === "JPY" ? 0 : 2);

    return symbol + new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: d,
      maximumFractionDigits: d,
    }).format(converted);
  }, [convert, currency]);

  // Short version: $4.2k / ₹3.5L etc
  const fmtShort = useCallback((usdAmount) => {
    const converted = convert(usdAmount);
    const symbol = CURRENCY_SYMBOLS[currency] ?? currency + " ";
    if (Math.abs(converted) >= 1_00_000) return symbol + (converted / 1_00_000).toFixed(1) + "L";
    if (Math.abs(converted) >= 1000)     return symbol + (converted / 1000).toFixed(1) + "k";
    return symbol + Math.abs(converted).toFixed(0);
  }, [convert, currency]);

  return { currency, setCurrency, rates, ratesLoaded, convert, fmt, fmtShort };
}
