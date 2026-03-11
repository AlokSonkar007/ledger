// src/services/marketApi.js
// 3 free APIs, no key required.
// Uses a fallback chain of CORS proxies in case one is down.

const PROXIES = [
  (url) => `https://api.allorigins.win/get?disableCache=true&url=${encodeURIComponent(url)}`,
  (url) => `https://corsproxy.io/?${encodeURIComponent(url)}`,
  (url) => `https://proxy.cors.sh/${url}`,
];

const proxyFetch = async (url) => {
  let lastError;
  for (const makeProxy of PROXIES) {
    try {
      const res = await fetch(makeProxy(url), { signal: AbortSignal.timeout(8000) });
      if (!res.ok) continue;
      const text = await res.text();
      // allorigins wraps response in { contents: "..." }, others return raw JSON
      try {
        const wrapper = JSON.parse(text);
        if (wrapper.contents) return JSON.parse(wrapper.contents);
        return wrapper;
      } catch {
        return JSON.parse(text);
      }
    } catch (e) {
      lastError = e;
      continue; // try next proxy
    }
  }
  throw lastError || new Error("All proxies failed");
};

// ── API 1: CoinGecko ──────────────────────────────────────────────────────────
// https://www.coingecko.com/api/documentation
export const fetchCryptos = () =>
  proxyFetch(
    "https://api.coingecko.com/api/v3/coins/markets" +
    "?vs_currency=usd" +
    "&ids=bitcoin,ethereum,solana,cardano,dogecoin,ripple" +
    "&order=market_cap_desc" +
    "&sparkline=false"
  );

// ── API 2: ExchangeRate-API ───────────────────────────────────────────────────
// https://www.exchangerate-api.com/docs/free
export const fetchForex = () =>
  proxyFetch("https://api.exchangerate-api.com/v4/latest/USD");

// ── API 3: CoinCap ────────────────────────────────────────────────────────────
// https://docs.coincap.io/
export const fetchBtcHistory = () => {
  const end   = Date.now();
  const start = end - 24 * 60 * 60 * 1000;
  return proxyFetch(
    `https://api.coincap.io/v2/assets/bitcoin/history?interval=h1&start=${start}&end=${end}`
  );
};
