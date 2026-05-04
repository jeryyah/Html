import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, QrCode, CreditCard, Wallet, Bell, Settings, TrendingUp, Shield, ChevronRight, Plus } from "lucide-react";
import SendPayment from "./SendPayment";
import Transactions from "./Transactions";
import QRIS from "./QRIS";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

const transactions = [
  { id: 1, name: "Netflix", type: "debit", amount: -15.99, time: "Today, 09:14", icon: "🎬", category: "Subscription" },
  { id: 2, name: "Salary", type: "credit", amount: +4500.00, time: "Yesterday", icon: "💼", category: "Income" },
  { id: 3, name: "Grab Food", type: "debit", amount: -28.50, time: "Yesterday", icon: "🍔", category: "Food" },
  { id: 4, name: "Shopee Pay", type: "credit", amount: +120.00, time: "2 days ago", icon: "🛍️", category: "Refund" },
  { id: 5, name: "Electricity", type: "debit", amount: -85.00, time: "3 days ago", icon: "⚡", category: "Bills" },
];

type ActivePage = "dashboard" | "send" | "transactions" | "qris";

export default function Dashboard() {
  const [activePage, setActivePage] = useState<ActivePage>("dashboard");
  const [activeCard, setActiveCard] = useState(0);

  const cards = [
    { name: "LANN Platinum", number: "•••• •••• •••• 4829", balance: 12480.50, color: "from-amber-500 via-yellow-400 to-amber-600", textColor: "text-amber-950" },
    { name: "LANN Black", number: "•••• •••• •••• 7731", balance: 5320.00, color: "from-gray-700 via-gray-600 to-gray-800", textColor: "text-white" },
  ];

  if (activePage === "send") return <SendPayment onBack={() => setActivePage("dashboard")} />;
  if (activePage === "transactions") return <Transactions onBack={() => setActivePage("dashboard")} />;
  if (activePage === "qris") return <QRIS onBack={() => setActivePage("dashboard")} />;

  return (
    <div className="min-h-screen bg-background grid-pattern">
      <div className="max-w-md mx-auto px-4 pb-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between pt-12 pb-6"
        >
          <div>
            <p className="text-muted-foreground text-sm tracking-widest uppercase">Good Morning</p>
            <h2 className="text-xl font-bold text-foreground">Lann Premium</h2>
          </div>
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full glass flex items-center justify-center relative"
            >
              <Bell size={18} className="text-foreground" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-400 rounded-full" />
            </motion.button>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center cursor-pointer"
            >
              <span className="text-amber-950 font-bold text-sm">L</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Card Carousel */}
        <motion.div
          custom={0}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="mb-6"
        >
          <div className="relative h-52 mb-4">
            {cards.map((card, i) => (
              <motion.div
                key={i}
                className={`absolute w-full h-48 rounded-2xl bg-gradient-to-br ${card.color} p-6 cursor-pointer shadow-2xl`}
                style={{
                  top: i === activeCard ? 0 : (i > activeCard ? 8 : -8),
                  zIndex: i === activeCard ? 10 : 5 - Math.abs(i - activeCard),
                  scale: i === activeCard ? 1 : 0.95,
                  boxShadow: i === activeCard ? "0 20px 60px rgba(0,0,0,0.5), 0 0 40px hsl(43 96% 56% / 0.2)" : "none",
                }}
                animate={{
                  top: i === activeCard ? 0 : i * 12,
                  scale: i === activeCard ? 1 : 1 - (Math.abs(i - activeCard) * 0.04),
                  opacity: Math.abs(i - activeCard) > 1 ? 0 : 1 - Math.abs(i - activeCard) * 0.3,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                onClick={() => setActiveCard(i)}
              >
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <p className={`text-xs font-semibold tracking-widest uppercase opacity-70 ${card.textColor}`}>{card.name}</p>
                    <p className={`text-2xl font-black mt-1 ${card.textColor}`}>
                      Rp {card.balance.toLocaleString("id-ID")}
                    </p>
                  </div>
                  <div className={`flex flex-col items-end gap-1`}>
                    <CreditCard size={24} className={`${card.textColor} opacity-60`} />
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <p className={`text-sm font-mono tracking-widest ${card.textColor} opacity-80`}>{card.number}</p>
                  <div className="flex gap-1">
                    <div className="w-6 h-6 rounded-full bg-black/20" />
                    <div className="w-6 h-6 rounded-full bg-black/10 -ml-3" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-center gap-2">
            {cards.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveCard(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === activeCard ? "w-6 bg-amber-400" : "w-1.5 bg-white/20"}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          custom={1}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-4 gap-3 mb-6"
        >
          {[
            { icon: <ArrowUpRight size={20} />, label: "Send", color: "text-amber-400", action: () => setActivePage("send") },
            { icon: <QrCode size={20} />, label: "QRIS", color: "text-emerald-400", action: () => setActivePage("qris") },
            { icon: <Wallet size={20} />, label: "Top Up", color: "text-blue-400", action: () => {} },
            { icon: <Plus size={20} />, label: "More", color: "text-purple-400", action: () => {} },
          ].map((item, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.94 }}
              onClick={item.action}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center border border-white/10 hover:border-amber-400/30 transition-colors">
                <span className={item.color}>{item.icon}</span>
              </div>
              <span className="text-xs text-muted-foreground">{item.label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Stats Row */}
        <motion.div
          custom={2}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-3 gap-3 mb-6"
        >
          {[
            { label: "Total In", value: "+Rp 4.6M", icon: <TrendingUp size={14} />, color: "text-emerald-400" },
            { label: "Total Out", value: "-Rp 1.2M", icon: <ArrowUpRight size={14} />, color: "text-red-400" },
            { label: "Saved", value: "Rp 3.4M", icon: <Shield size={14} />, color: "text-amber-400" },
          ].map((stat, i) => (
            <div key={i} className="glass rounded-2xl p-3 border border-white/5">
              <div className={`flex items-center gap-1 mb-1 ${stat.color}`}>
                {stat.icon}
                <span className="text-xs opacity-80">{stat.label}</span>
              </div>
              <p className="text-sm font-bold text-foreground">{stat.value}</p>
            </div>
          ))}
        </motion.div>

        {/* Recent Transactions */}
        <motion.div
          custom={3}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-foreground">Recent Activity</h3>
            <button
              onClick={() => setActivePage("transactions")}
              className="text-xs text-amber-400 flex items-center gap-1 hover:text-amber-300 transition-colors"
            >
              See all <ChevronRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {transactions.slice(0, 4).map((tx, i) => (
              <motion.div
                key={tx.id}
                custom={3 + i * 0.5}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                className="glass rounded-2xl p-4 border border-white/5 flex items-center gap-4 hover:border-amber-400/20 transition-all cursor-pointer"
                whileHover={{ x: 2 }}
              >
                <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center text-xl flex-shrink-0">
                  {tx.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground text-sm">{tx.name}</p>
                  <p className="text-xs text-muted-foreground">{tx.category} · {tx.time}</p>
                </div>
                <div className="text-right">
                  <p className={`font-bold text-sm ${tx.type === "credit" ? "text-emerald-400" : "text-foreground"}`}>
                    {tx.type === "credit" ? "+" : ""}Rp {Math.abs(tx.amount).toLocaleString("id-ID", { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Nav */}
      <motion.nav
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.4, duration: 0.5, type: "spring" }}
        className="fixed bottom-0 left-0 right-0 glass border-t border-white/10"
      >
        <div className="max-w-md mx-auto px-6 py-4 flex justify-around">
          {[
            { icon: <Wallet size={20} />, label: "Home", active: true },
            { icon: <QrCode size={20} />, label: "QRIS", active: false, action: () => setActivePage("qris") },
            { icon: <ArrowUpRight size={20} />, label: "Send", active: false, action: () => setActivePage("send") },
            { icon: <Settings size={20} />, label: "Settings", active: false },
          ].map((item, i) => (
            <button
              key={i}
              onClick={item.action}
              className={`flex flex-col items-center gap-1 transition-colors ${item.active ? "text-amber-400" : "text-muted-foreground hover:text-foreground"}`}
            >
              {item.icon}
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </motion.nav>
    </div>
  );
}
