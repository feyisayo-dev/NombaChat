"use client";

import { Sidebar } from "../component/Sidebar";
import { useState } from "react";
import { StatCard } from "../component/Statcard";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import {
  LayoutDashboard,
  Receipt,
  Package,
  Users,
  Settings,
  Bell,
  TrendingUp,
  TrendingDown,
  Wallet,
  Clock,
  AlertTriangle,
  ShoppingBag,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";


type OrderStatus = "paid" | "pending_payment" | "short_paid" | "cancelled";

type Order = {
  ref: string; // merchant_tx_ref
  customer: string; // masked whatsapp_number
  item: string;
  amountNaira: number;
  status: OrderStatus;
  time: string;
};

type Product = {
  name: string;
  priceNaira: number;
  stock: number;
};


const naira = (n: number) =>
  "₦" + n.toLocaleString("en-NG", { maximumFractionDigits: 0 });

const STATUS_STYLE: Record<
  OrderStatus,
  { label: string; bg: string; fg: string }
> = {
  paid: { label: "paid", bg: "#E7F6EC", fg: "#1B7A3D" },
  pending_payment: { label: "pending", bg: "#FEF4E6", fg: "#B4740E" },
  short_paid: { label: "short-paid", bg: "#FDEAEA", fg: "#C0322B" },
  cancelled: { label: "cancelled", bg: "#EEF0F2", fg: "#6B7280" },
};


const REVENUE_BY_MONTH = [
  { m: "Jan", v: 210 }, { m: "Feb", v: 340 }, { m: "Mar", v: 290 },
  { m: "Apr", v: 480 }, { m: "May", v: 720 }, { m: "Jun", v: 540 },
  { m: "Jul", v: 610 }, { m: "Aug", v: 890 }, { m: "Sep", v: 760 },
  { m: "Oct", v: 940 }, { m: "Nov", v: 820 }, { m: "Dec", v: 1120 },
];

const ORDERS_TREND = [
  { d: "1", v: 12 }, { d: "5", v: 19 }, { d: "9", v: 15 },
  { d: "13", v: 27 }, { d: "17", v: 22 }, { d: "21", v: 38 },
  { d: "25", v: 31 }, { d: "29", v: 45 },
];

const ORDERS: Order[] = [
  { ref: "LB-8842", customer: "+234 803 ••• 1120", item: "Black polo (L)", amountNaira: 12000, status: "paid", time: "2m ago" },
  { ref: "LB-8841", customer: "+234 810 ••• 4471", item: "Face cap ×2", amountNaira: 9000, status: "pending_payment", time: "8m ago" },
  { ref: "LB-8838", customer: "+234 802 ••• 9903", item: "Hoodie (XL)", amountNaira: 18500, status: "short_paid", time: "22m ago" },
  { ref: "LB-8836", customer: "+234 806 ••• 2245", item: "Joggers (M)", amountNaira: 14000, status: "cancelled", time: "40m ago" },
  { ref: "LB-8834", customer: "+234 809 ••• 7781", item: "Polo + cap bundle", amountNaira: 15500, status: "paid", time: "1h ago" },
];

const TOP_PRODUCTS: Product[] = [
  { name: "Black polo", priceNaira: 12000, stock: 8 },
  { name: "Hoodie", priceNaira: 18500, stock: 3 },
  { name: "Face cap", priceNaira: 4500, stock: 22 },
  { name: "Joggers", priceNaira: 14000, stock: 11 },
];

const NAV = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: Receipt, label: "Orders" },
  { icon: Package, label: "Products" },
  { icon: Users, label: "Customers" },
  { icon: Settings, label: "Settings" },
];


export default function OverviewPage() {
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");

  const shown =
    filter === "all" ? ORDERS : ORDERS.filter((o) => o.status === filter);

  return (
    <div className="wc-root">
      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <main className="main">
        {/* Topbar */}
        <header className="topbar">
          <div>
            <h1 className="hi">
              Welcome, Agba <span className="wave">👋</span>
            </h1>
            <p className="sub">
              Orders, payments and catalogue at a glance.
            </p>
          </div>
          <div className="topbar-right">
            <button className="icon-btn" aria-label="Notifications">
              <Bell size={18} />
              <span className="badge" />
            </button>
            <button className="export">
              <ArrowUpRight size={16} />
              Export report
            </button>
            <div className="avatar">AF</div>
          </div>
        </header>

        {/* Stat cards */}
        <section className="stats">
          <StatCard label="Paid today" value={naira(84500)} delta="+3.1%" up deltaNote="vs yesterday" icon={Wallet} />
          <StatCard label="Pending payment" value={naira(31200)} delta="7 orders" up deltaNote="awaiting checkout" icon={Clock} />
          <StatCard label="Short-paid" value="2" delta="needs review" up={false} deltaNote="underpaid orders" icon={AlertTriangle} />
          <StatCard label="Orders today" value="19" delta="+9.4%" up deltaNote="vs last week" icon={ShoppingBag} />
        </section>

        {/* Chart + Top products */}
        <section className="split">
          <div className="card chart-card">
            <div className="card-head">
              <div>
                <h3>Revenue overview</h3>
                <p className="muted">Confirmed payments, 2026</p>
              </div>
              <span className="pill-green">+8.4% ↗</span>
            </div>
            <div className="big-figure">{naira(986432)}</div>
            <div style={{ width: "100%", height: 240 }}>
              <ResponsiveContainer>
                <BarChart data={REVENUE_BY_MONTH} barCategoryGap="30%">
                  <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#9AA1AC" }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#9AA1AC" }} width={30} />
                  <Tooltip
                    cursor={{ fill: "rgba(0,0,0,0.03)" }}
                    contentStyle={{ borderRadius: 12, border: "1px solid #EAECEF", fontSize: 13 }}
                    formatter={(value) => {
                      const numericValue = typeof value === "number" ? value : 0;
                      return [naira(numericValue * 1000), "Revenue"];
                    }}
                  />
                  <Bar dataKey="v" radius={[6, 6, 0, 0]}>
                    {REVENUE_BY_MONTH.map((entry, i) => (
                      <Cell key={i} fill={entry.m === "Dec" ? "#16A34A" : "#E4E7EB"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card list-card">
            <div className="card-head">
              <h3>Top products</h3>
              <span className="dots">•••</span>
            </div>
            <ul className="prod-list">
              {TOP_PRODUCTS.map((p) => (
                <li key={p.name}>
                  <span className="prod-thumb">
                    <Package size={18} />
                  </span>
                  <span className="prod-meta">
                    <span className="prod-name">{p.name}</span>
                    <span className={`prod-stock ${p.stock <= 5 ? "low" : ""}`}>
                      {p.stock <= 5 ? `${p.stock} left · low` : `${p.stock} in stock`}
                    </span>
                  </span>
                  <span className="prod-price">{naira(p.priceNaira)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Orders trend + live orders */}
        <section className="split">
          <div className="card">
            <div className="card-head">
              <div>
                <h3>Customer orders</h3>
                <p className="muted">1 Jan – 12 Dec 2026</p>
              </div>
              <span className="pill-green">+9.4% ↗</span>
            </div>
            <div className="big-figure">45,637</div>
            <div style={{ width: "100%", height: 180 }}>
              <ResponsiveContainer>
                <AreaChart data={ORDERS_TREND}>
                  <defs>
                    <linearGradient id="ord" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#16A34A" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#16A34A" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="d" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#9AA1AC" }} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #EAECEF", fontSize: 13 }} />
                  <Area type="monotone" dataKey="v" stroke="#16A34A" strokeWidth={2.5} fill="url(#ord)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <div className="card-head">
              <h3>Live orders</h3>
              <div className="filters">
                {(["all", "pending_payment", "paid"] as const).map((f) => (
                  <button
                    key={f}
                    className={`chip ${filter === f ? "chip-on" : ""}`}
                    onClick={() => setFilter(f)}
                  >
                    {f === "all" ? "All" : f === "pending_payment" ? "Pending" : "Paid"}
                  </button>
                ))}
              </div>
            </div>
            <div className="table">
              <div className="tr th">
                <span>Ref</span>
                <span>Customer</span>
                <span className="right">Amount</span>
                <span className="right">Status</span>
              </div>
              {shown.map((o) => {
                const s = STATUS_STYLE[o.status];
                return (
                  <div className="tr" key={o.ref}>
                    <span className="mono">{o.ref}</span>
                    <span className="cust">
                      {o.customer}
                      <small>{o.item}</small>
                    </span>
                    <span className="right">{naira(o.amountNaira)}</span>
                    <span className="right">
                      <span className="status" style={{ background: s.bg, color: s.fg }}>
                        {s.label}
                      </span>
                    </span>
                  </div>
                );
              })}
              {shown.length === 0 && (
                <div className="empty">No orders in this view.</div>
              )}
            </div>
          </div>
        </section>
      </main>



      {/* ---------------- styles ---------------- */}
      <style jsx>{`
        .wc-root {
          display: grid;
          grid-template-columns: 232px 1fr;
          min-height: 100vh;
          background: #F5F6F8;
          color: #1A1D21;
          font-family: "Inter", system-ui, -apple-system, sans-serif;
        }
        /* Sidebar */
        .sidebar {
          background: #fff;
          border-right: 1px solid #EAECEF;
          padding: 22px 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          position: sticky;
          top: 0;
          height: 100vh;
        }
        .brand { display: flex; align-items: center; gap: 10px; padding: 4px 8px 20px; }
        .brand-mark {
          width: 34px; height: 34px; border-radius: 10px;
          background: #16A34A; color: #fff;
          display: grid; place-items: center;
        }
        .brand-name { font-weight: 700; font-size: 16px; letter-spacing: -0.02em; }
        .nav { display: flex; flex-direction: column; gap: 4px; }
        .nav-item {
          display: flex; align-items: center; gap: 11px;
          padding: 10px 12px; border-radius: 10px;
          color: #6B7280; font-size: 14px; font-weight: 500;
          text-decoration: none; transition: background .15s, color .15s;
        }
        .nav-item:hover { background: #F5F6F8; color: #1A1D21; }
        .nav-item.on { background: #E7F6EC; color: #1B7A3D; }
        .bot-status {
          margin-top: auto; display: flex; align-items: center; gap: 8px;
          font-size: 13px; color: #1B7A3D; background: #E7F6EC;
          padding: 9px 12px; border-radius: 10px;
        }
        .dot { width: 8px; height: 8px; border-radius: 50%; background: #16A34A; }

        /* Main */
        .main { padding: 24px 28px 40px; max-width: 1240px; }
        .topbar { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 22px; }
        .hi { font-size: 22px; font-weight: 700; letter-spacing: -0.02em; margin: 0; }
        .wave { font-weight: 400; }
        .sub { margin: 4px 0 0; color: #6B7280; font-size: 14px; }
        .topbar-right { display: flex; align-items: center; gap: 12px; }
        .icon-btn {
          position: relative; width: 40px; height: 40px; border-radius: 12px;
          border: 1px solid #EAECEF; background: #fff; color: #6B7280;
          display: grid; place-items: center; cursor: pointer;
        }
        .badge { position: absolute; top: 9px; right: 10px; width: 7px; height: 7px; border-radius: 50%; background: #E24B4A; }
        .export {
          display: flex; align-items: center; gap: 6px;
          background: #fff; border: 1px solid #EAECEF; border-radius: 12px;
          padding: 0 16px; height: 40px; font-size: 14px; font-weight: 500;
          cursor: pointer; color: #1A1D21;
        }
        .export:hover { background: #F5F6F8; }
        .avatar {
          width: 40px; height: 40px; border-radius: 12px; background: #16A34A;
          color: #fff; display: grid; place-items: center; font-size: 13px; font-weight: 600;
        }

        /* Cards */
        .card {
          background: #fff; border: 1px solid #EAECEF; border-radius: 16px;
          padding: 20px;
        }
        .card-head { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }
        .card-head h3 { margin: 0; font-size: 15px; font-weight: 600; }
        .muted { margin: 3px 0 0; font-size: 12.5px; color: #9AA1AC; }
        .dots { color: #C0C6CE; letter-spacing: 1px; }
        .pill-green { background: #E7F6EC; color: #1B7A3D; font-size: 12px; font-weight: 600; padding: 4px 9px; border-radius: 8px; }

        /* Stats */
        .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 16px; }
        .stat-top { display: flex; justify-content: space-between; align-items: center; }
        .stat-label { font-size: 13.5px; color: #6B7280; }
        .stat-icon { width: 34px; height: 34px; border-radius: 10px; background: #F5F6F8; color: #6B7280; display: grid; place-items: center; }
        .stat-value { font-size: 30px; font-weight: 700; letter-spacing: -0.03em; margin: 14px 0 10px; }
        .stat-foot { display: flex; align-items: center; gap: 8px; }
        .delta { display: inline-flex; align-items: center; gap: 3px; font-size: 12.5px; font-weight: 600; }
        .delta.up { color: #1B7A3D; }
        .delta.down { color: #C0322B; }
        .stat-note { font-size: 12.5px; color: #9AA1AC; }

        /* Split rows */
        .split { display: grid; grid-template-columns: 1.55fr 1fr; gap: 16px; margin-bottom: 16px; }
        .big-figure { font-size: 30px; font-weight: 700; letter-spacing: -0.03em; margin: 10px 0 16px; }

        /* Top products */
        .prod-list { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; }
        .prod-list li { display: flex; align-items: center; gap: 12px; padding: 11px 0; border-bottom: 1px solid #F0F1F3; }
        .prod-list li:last-child { border-bottom: none; }
        .prod-thumb { width: 40px; height: 40px; border-radius: 10px; background: #F5F6F8; color: #6B7280; display: grid; place-items: center; }
        .prod-meta { display: flex; flex-direction: column; flex: 1; }
        .prod-name { font-size: 14px; font-weight: 500; }
        .prod-stock { font-size: 12px; color: #9AA1AC; }
        .prod-stock.low { color: #B4740E; }
        .prod-price { font-size: 14px; font-weight: 600; }

        /* Table */
        .filters { display: flex; gap: 6px; }
        .chip { border: 1px solid #EAECEF; background: #fff; color: #6B7280; font-size: 12.5px; padding: 5px 12px; border-radius: 8px; cursor: pointer; }
        .chip-on { background: #E7F6EC; color: #1B7A3D; border-color: #CDEBD6; }
        .table { margin-top: 6px; }
        .tr { display: grid; grid-template-columns: 84px 1fr 90px 92px; align-items: center; padding: 11px 0; border-bottom: 1px solid #F0F1F3; font-size: 13.5px; }
        .tr:last-child { border-bottom: none; }
        .th { color: #9AA1AC; font-size: 12px; font-weight: 500; }
        .right { text-align: right; }
        .mono { font-family: "SF Mono", ui-monospace, monospace; font-size: 12.5px; color: #6B7280; }
        .cust { display: flex; flex-direction: column; }
        .cust small { color: #9AA1AC; font-size: 12px; }
        .status { display: inline-block; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 20px; }
        .empty { padding: 24px 0; text-align: center; color: #9AA1AC; font-size: 13.5px; }

        @media (max-width: 900px) {
          .wc-root { grid-template-columns: 1fr; }
          .sidebar { position: static; height: auto; flex-direction: row; flex-wrap: wrap; }
          .bot-status { margin: 0; }
          .stats { grid-template-columns: repeat(2, 1fr); }
          .split { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
