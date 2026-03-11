// src/components/pages/MarketsPage.jsx
import { Card, Button, EmptyState } from "../ui";
import BtcChart from "../charts/BtcChart";
import { fmt } from "../../utils/formatters";
import useMarkets from "../../hooks/useMarkets";

const FIAT_CODES = ["EUR","GBP","JPY","CAD","AUD","INR","CHF","CNY"];

// Visual badge showing API name, status, and a link to the raw endpoint
function ApiBadge({ label, status, url, v }) {
  const colors = { idle:"#999", loading:v.accent, ok:v.green, error:v.red };
  const icons  = { idle:"○", loading:"⟳", ok:"●", error:"✕" };
  return (
    <a href={url} target="_blank" rel="noreferrer" style={{
      display:"inline-flex", alignItems:"center", gap:7, padding:"7px 14px",
      borderRadius:20, border:`1px solid ${v.border}`, textDecoration:"none",
      background:v.bg, fontSize:12.5, color:v.textSecondary,
      fontFamily:"Outfit,sans-serif", transition:"all 0.15s",
    }}>
      <span style={{
        color:colors[status], fontSize:status==="loading"?16:10,
        display:"inline-block",
        animation: status==="loading" ? "spin 1s linear infinite" : "none",
      }}>
        {icons[status]}
      </span>
      <span style={{ fontWeight:600 }}>{label}</span>
      <span style={{ fontSize:10, color:v.textMuted }}>↗ view endpoint</span>
    </a>
  );
}

export default function MarketsPage({ v, dark }) {
  const { cryptos, forex, btcHistory, status, isLoading, lastUpdated, refresh } = useMarkets();

  const btcData = cryptos.find((c) => c.id === "bitcoin");

  return (
    <div style={{ animation:"fadeIn 0.3s ease" }}>
      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20 }}>
        <div>
          <div style={{ fontFamily:"Lora,serif", fontSize:26, color:v.textPrimary }}>Live Markets</div>
          <div style={{ color:v.textMuted, fontSize:13, marginTop:3 }}>
            Real-time data from 3 free public APIs
            {lastUpdated && <span> · Last updated {lastUpdated}</span>}
          </div>
        </div>
        <Button onClick={refresh} disabled={isLoading} v={v}>
          {isLoading ? "⟳ Fetching…" : "⟳ Refresh"}
        </Button>
      </div>

      {/* API Status Badges — shows exactly which APIs are being called */}
      <div style={{ display:"flex", gap:10, marginBottom:24, flexWrap:"wrap" }}>
        <ApiBadge
          label="CoinGecko API"
          status={status.coingecko}
          url="https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum&order=market_cap_desc&sparkline=false"
          v={v}
        />
        <ApiBadge
          label="ExchangeRate-API"
          status={status.exchangerate}
          url="https://api.exchangerate-api.com/v4/latest/USD"
          v={v}
        />
        <ApiBadge
          label="CoinCap API"
          status={status.coincap}
          url="https://api.coincap.io/v2/assets/bitcoin"
          v={v}
        />
      </div>

      {/* Info note about CORS proxy */}
      <div style={{
        padding:"10px 16px", borderRadius:10, background:v.blueLight,
        color:v.blue, fontSize:12.5, marginBottom:20,
        border:`1px solid ${v.blue}22`,
      }}>
        <strong>How it works:</strong> All three APIs are free and need no API key.
        Requests are routed via <strong>allorigins.win</strong> as a CORS proxy so they work from the browser.
      </div>

      {/* Loading spinner */}
      {isLoading && cryptos.length === 0 && (
        <div style={{ textAlign:"center", padding:"80px 0", color:v.textMuted }}>
          <div style={{ fontSize:40, marginBottom:16, display:"inline-block", animation:"spin 1s linear infinite" }}>⟳</div>
          <div style={{ fontSize:15, marginBottom:6 }}>Calling live APIs…</div>
          <div style={{ fontSize:12 }}>CoinGecko · ExchangeRate-API · CoinCap</div>
        </div>
      )}

      {/* API 3: CoinCap — BTC 24h Chart */}
      {btcHistory.length > 0 && (
        <BtcChart
          data={btcHistory}
          currentPrice={btcData?.current_price}
          change24h={btcData?.price_change_percentage_24h}
          v={v} dark={dark}
        />
      )}

      {/* API 1: CoinGecko Crypto Grid */}
      {(cryptos.length > 0 || status.coingecko !== "idle") && (
        <Card v={v} hover={false} style={{ marginBottom:20 }}>
          <div style={{ marginBottom:16 }}>
            <div style={{ fontFamily:"Lora,serif", fontSize:17, color:v.textPrimary }}>🪙 Cryptocurrency Prices</div>
            <div style={{ fontSize:11.5, color:v.textMuted, marginTop:3 }}>
              <strong>API 1:</strong> CoinGecko · api.coingecko.com · free, no key required
            </div>
          </div>
          {status.coingecko === "error" ? (
            <div style={{ padding:"14px", background:v.redLight, borderRadius:10, color:v.red, fontSize:13 }}>
              ⚠ CoinGecko is temporarily unavailable. Click Refresh to retry.
            </div>
          ) : cryptos.length === 0 ? (
            <EmptyState icon="⟳" title="Loading crypto data…" v={v} />
          ) : (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
              {cryptos.map((c) => (
                <div key={c.id} style={{
                  padding:"14px 16px", background:v.bg, borderRadius:12, border:`1px solid ${v.border}`,
                }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                    <img src={c.image} alt={c.name} style={{ width:28, height:28, borderRadius:"50%" }} onError={(e)=>{e.target.style.display="none"}} />
                    <div>
                      <div style={{ fontSize:13.5, fontWeight:700, color:v.textPrimary }}>{c.symbol?.toUpperCase()}</div>
                      <div style={{ fontSize:11, color:v.textMuted }}>{c.name}</div>
                    </div>
                  </div>
                  <div style={{ fontFamily:"Lora,serif", fontSize:18, fontWeight:600, color:v.textPrimary, marginBottom:4 }}>
                    ${c.current_price?.toLocaleString()}
                  </div>
                  <div style={{ fontSize:12.5, fontWeight:600, color: c.price_change_percentage_24h>=0 ? v.green : v.red }}>
                    {c.price_change_percentage_24h>=0 ? "▲" : "▼"} {Math.abs(c.price_change_percentage_24h)?.toFixed(2)}% (24h)
                  </div>
                  <div style={{ fontSize:11, color:v.textMuted, marginTop:4 }}>
                    Cap: ${(c.market_cap/1e9).toFixed(1)}B
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* API 2: ExchangeRate-API Forex */}
      {(forex || status.exchangerate !== "idle") && (
        <Card v={v} hover={false}>
          <div style={{ marginBottom:16 }}>
            <div style={{ fontFamily:"Lora,serif", fontSize:17, color:v.textPrimary }}>💱 Forex Rates</div>
            <div style={{ fontSize:11.5, color:v.textMuted, marginTop:3 }}>
              <strong>API 2:</strong> ExchangeRate-API · api.exchangerate-api.com · Base: USD · free, no key
            </div>
          </div>
          {status.exchangerate === "error" ? (
            <div style={{ padding:"14px", background:v.redLight, borderRadius:10, color:v.red, fontSize:13 }}>
              ⚠ ExchangeRate API is temporarily unavailable. Click Refresh to retry.
            </div>
          ) : !forex ? (
            <EmptyState icon="⟳" title="Loading forex rates…" v={v} />
          ) : (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
              {FIAT_CODES.map((code) => (
                <div key={code} style={{ padding:"14px 16px", background:v.bg, borderRadius:10, border:`1px solid ${v.border}` }}>
                  <div style={{ fontSize:11, fontWeight:600, color:v.textMuted, letterSpacing:"0.5px", marginBottom:8 }}>
                    USD → {code}
                  </div>
                  <div style={{ fontFamily:"Lora,serif", fontSize:22, fontWeight:600, color:v.textPrimary }}>
                    {forex[code]?.toFixed(code==="JPY" ? 1 : 3)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
