// src/hooks/useMarkets.js
import { useState, useCallback, useEffect } from "react";
import { fetchCryptos, fetchForex, fetchBtcHistory } from "../services/marketApi";

export default function useMarkets() {
  const [cryptos,    setCryptos]    = useState([]);
  const [forex,      setForex]      = useState(null);
  const [btcHistory, setBtcHistory] = useState([]);
  const [status,     setStatus]     = useState({
    coingecko:    "idle",
    exchangerate: "idle",
    coincap:      "idle",
  });
  const [lastUpdated, setLastUpdated] = useState("");

  const refresh = useCallback(async () => {
    setStatus({ coingecko: "loading", exchangerate: "loading", coincap: "loading" });

    // API 1 — CoinGecko
    fetchCryptos()
      .then((data) => { setCryptos(data); setStatus((p) => ({ ...p, coingecko: "ok" })); })
      .catch(() =>     setStatus((p) => ({ ...p, coingecko: "error" })));

    // API 2 — ExchangeRate-API
    fetchForex()
      .then((data) => { setForex(data.rates); setStatus((p) => ({ ...p, exchangerate: "ok" })); })
      .catch(() =>     setStatus((p) => ({ ...p, exchangerate: "error" })));

    // API 3 — CoinCap
    fetchBtcHistory()
      .then((data) => {
        const points = (data.data || []).map((p) => ({
          time:  new Date(p.time).getHours() + "h",
          price: Math.round(parseFloat(p.priceUsd)),
        }));
        setBtcHistory(points);
        setStatus((p) => ({ ...p, coincap: "ok" }));
      })
      .catch(() => setStatus((p) => ({ ...p, coincap: "error" })));

    setLastUpdated(new Date().toLocaleTimeString());
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const isLoading = Object.values(status).some((s) => s === "loading");

  return { cryptos, forex, btcHistory, status, isLoading, lastUpdated, refresh };
}
