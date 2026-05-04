import { motion } from "framer-motion";
import { ArrowLeft, Filter } from "lucide-react";

interface TransactionsProps {
  onBack: () => void;
}

const allTransactions = [
  { id: 1, name: "Netflix", type: "debit", amount: -15.99, time: "Today, 09:14", icon: "🎬", category: "Subscription", date: "May 4" },
  { id: 2, name: "Salary", type: "credit", amount: +4500.00, time: "Yesterday, 08:00", icon: "💼", category: "Income", date: "May 3" },
  { id: 3, name: "Grab Food", type: "debit", amount: -28.50, time: "Yesterday, 12:33", icon: "🍔", category: "Food", date: "May 3" },
  { id: 4, name: "Shopee Pay", type: "credit", amount: +120.00, time: "2 days ago, 14:10", icon: "🛍️", category: "Refund", date: "May 2" },
  { id: 5, name: "Electricity", type: "debit", amount: -85.00, time: "3 days ago, 10:00", icon: "⚡", category: "Bills", date: "May 1" },
  { id: 6, name: "Budi Santoso", type: "credit", amount: +200.00, time: "3 days ago, 15:22", icon: "👤", category: "Transfer In", date: "May 1" },
  { id: 7, name: "Spotify", type: "debit", amount: -9.99, time: "4 days ago", icon: "🎵", category: "Subscription", date: "Apr 30" },
  { id: 8, name: "Top Up", type: "credit", amount: +1000.00, time: "5 days ago", icon: "💳", category: "Top Up", date: "Apr 29" },
  { id: 9, name: "GoPay Transfer", type: "debit", amount: -150.00, time: "6 days ago", icon: "📱", category: "Transfer Out", date: "Apr 28" },
  { id: 10, name: "Interest", type: "credit", amount: +12.50, time: "7 days ago", icon: "📈", category: "Interest", date: "Apr 27" },
];

const grouped: Record<string, typeof allTransactions> = {};
allTransactions.forEach(tx => {
  if (!grouped[tx.date]) grouped[tx.date] = [];
  grouped[tx.date].push(tx);
});

export default function Transactions({ onBack }: TransactionsProps) {
  return (
    <div className="min-h-screen bg-background grid-pattern">
      <div className="max-w-md mx-auto px-4 pb-12">
        {/* Header */}
        <div className="flex items-center justify-between pt-12 pb-6">
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBack}
              className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center"
            >
              <ArrowLeft size={18} />
            </motion.button>
            <h1 className="text-xl font-bold">Transactions</h1>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center"
          >
            <Filter size={16} className="text-amber-400" />
          </motion.button>
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl border border-white/10 p-5 mb-6 flex gap-6"
        >
          <div>
            <p className="text-xs text-muted-foreground mb-1">Total Income</p>
            <p className="text-lg font-bold text-emerald-400">+Rp 5,832.50</p>
          </div>
          <div className="w-px bg-white/10" />
          <div>
            <p className="text-xs text-muted-foreground mb-1">Total Expense</p>
            <p className="text-lg font-bold text-red-400">-Rp 289.48</p>
          </div>
        </motion.div>

        {/* Grouped Transactions */}
        {Object.entries(grouped).map(([date, txs], groupIdx) => (
          <div key={date} className="mb-6">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: groupIdx * 0.05 }}
              className="text-xs text-muted-foreground tracking-widest uppercase mb-3 px-1"
            >
              {date}
            </motion.p>
            <div className="space-y-3">
              {txs.map((tx, i) => (
                <motion.div
                  key={tx.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: groupIdx * 0.05 + i * 0.04 }}
                  whileHover={{ x: 2 }}
                  className="glass rounded-2xl p-4 border border-white/5 hover:border-amber-400/20 flex items-center gap-4 transition-all cursor-pointer"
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
          </div>
        ))}
      </div>
    </div>
  );
}
