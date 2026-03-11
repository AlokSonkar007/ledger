// src/components/charts/BtcChart.jsx
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { fmt } from "../../utils/formatters";
import { Card } from "../ui";

export default function BtcChart({ data, currentPrice, change24h, v, dark }) {
  const ttStyle = {
    backgroundColor: dark ? "#1C1A17" : "#fff",
    border:`1px solid ${v.border}`, borderRadius:10,
    fontFamily:"Outfit,sans-serif", fontSize:12,
  };

  const isUp = change24h >= 0;

  return (
    <Card v={v} hover={false} style={{ marginBottom:20 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
        <div>
          <div style={{ fontFamily:"Lora,serif", fontSize:17, color:v.textPrimary }}>₿ Bitcoin — 24h Price</div>
          <div style={{ fontSize:11, color:v.textMuted, marginTop:2 }}>
            Source: <strong>CoinCap API</strong> · api.coincap.io · hourly intervals · no key required
          </div>
        </div>
        {currentPrice && (
          <div style={{ textAlign:"right" }}>
            <div style={{ fontFamily:"Lora,serif", fontSize:22, fontWeight:700, color:v.textPrimary }}>
              ${currentPrice.toLocaleString()}
            </div>
            <div style={{ fontSize:12, fontWeight:600, color:isUp ? v.green : v.red }}>
              {isUp ? "▲" : "▼"} {Math.abs(change24h).toFixed(2)}% today
            </div>
          </div>
        )}
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="btcGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={v.accent} stopOpacity={0.3} />
              <stop offset="95%" stopColor={v.accent} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={v.border} />
          <XAxis dataKey="time" tick={{ fill:v.textMuted, fontSize:10, fontFamily:"Outfit" }} axisLine={false} tickLine={false} interval={3} />
          <YAxis tick={{ fill:v.textMuted, fontSize:10, fontFamily:"Outfit" }} axisLine={false} tickLine={false}
            tickFormatter={(val) => "$" + (val/1000).toFixed(0)+"k"} domain={["auto","auto"]} />
          <Tooltip contentStyle={ttStyle} formatter={(val) => [`$${val.toLocaleString()}`, "BTC Price"]} />
          <Area type="monotone" dataKey="price" stroke={v.accent} fill="url(#btcGrad)" strokeWidth={2} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
