import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Search, CheckCircle2, ChevronRight } from "lucide-react";

interface SendPaymentProps {
  onBack: () => void;
}

const contacts = [
  { id: 1, name: "Rizky Ananda", number: "0812-xxxx-1234", avatar: "R", color: "from-amber-500 to-orange-600" },
  { id: 2, name: "Siti Nurhaliza", number: "0821-xxxx-5678", avatar: "S", color: "from-purple-500 to-violet-600" },
  { id: 3, name: "Budi Santoso", number: "0856-xxxx-9012", avatar: "B", color: "from-emerald-500 to-teal-600" },
  { id: 4, name: "Dewi Rahayu", number: "0878-xxxx-3456", avatar: "D", color: "from-rose-500 to-pink-600" },
  { id: 5, name: "Ahmad Fauzi", number: "0895-xxxx-7890", avatar: "A", color: "from-blue-500 to-cyan-600" },
];

const amounts = [50000, 100000, 250000, 500000];

type Step = "select" | "amount" | "confirm" | "success";

export default function SendPayment({ onBack }: SendPaymentProps) {
  const [step, setStep] = useState<Step>("select");
  const [selected, setSelected] = useState<typeof contacts[0] | null>(null);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [search, setSearch] = useState("");

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSend = () => {
    setStep("success");
    setTimeout(() => {
      onBack();
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-background grid-pattern">
      <div className="max-w-md mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-4 pt-12 pb-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={step === "select" ? onBack : () => setStep(step === "amount" ? "select" : "amount")}
            className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center"
          >
            <ArrowLeft size={18} />
          </motion.button>
          <h1 className="text-xl font-bold">Send Money</h1>
        </div>

        {/* Steps indicator */}
        <div className="flex gap-2 mb-8">
          {["Select", "Amount", "Confirm"].map((s, i) => {
            const stepIndex = ["select", "amount", "confirm"].indexOf(step);
            return (
              <div key={s} className="flex-1 flex flex-col gap-1">
                <div className={`h-1 rounded-full transition-all duration-500 ${i <= stepIndex ? "gold-gradient" : "bg-white/10"}`} />
                <span className={`text-xs ${i <= stepIndex ? "text-amber-400" : "text-muted-foreground"}`}>{s}</span>
              </div>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Select Contact */}
          {step === "select" && (
            <motion.div
              key="select"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <div className="glass rounded-2xl p-3 border border-white/10 flex items-center gap-3 mb-6">
                <Search size={16} className="text-muted-foreground flex-shrink-0" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search recipient..."
                  className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none flex-1"
                />
              </div>

              <div className="space-y-3">
                {filtered.map((contact, i) => (
                  <motion.button
                    key={contact.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ x: 4 }}
                    onClick={() => { setSelected(contact); setStep("amount"); }}
                    className="w-full glass rounded-2xl p-4 border border-white/5 hover:border-amber-400/30 flex items-center gap-4 transition-all"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${contact.color} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white font-bold text-lg">{contact.avatar}</span>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-foreground">{contact.name}</p>
                      <p className="text-xs text-muted-foreground">{contact.number}</p>
                    </div>
                    <ChevronRight size={16} className="text-muted-foreground" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Amount */}
          {step === "amount" && selected && (
            <motion.div
              key="amount"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              {/* Recipient */}
              <div className="flex items-center gap-4 glass rounded-2xl p-4 border border-white/10 mb-8">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selected.color} flex items-center justify-center`}>
                  <span className="text-white font-bold text-lg">{selected.avatar}</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{selected.name}</p>
                  <p className="text-xs text-muted-foreground">{selected.number}</p>
                </div>
              </div>

              {/* Amount display */}
              <div className="text-center mb-8">
                <p className="text-muted-foreground text-sm mb-3">Enter amount</p>
                <div className="text-5xl font-black text-foreground">
                  <span className="text-amber-400 text-2xl">Rp</span>{" "}
                  {amount ? parseInt(amount).toLocaleString("id-ID") : "0"}
                </div>
              </div>

              {/* Quick amounts */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {amounts.map(a => (
                  <motion.button
                    key={a}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setAmount(a.toString())}
                    className={`py-3 rounded-xl border text-sm font-semibold transition-all ${amount === a.toString() ? "gold-gradient text-amber-950 border-transparent" : "glass border-white/10 text-foreground hover:border-amber-400/40"}`}
                  >
                    Rp {a.toLocaleString("id-ID")}
                  </motion.button>
                ))}
              </div>

              {/* Note */}
              <div className="glass rounded-2xl p-4 border border-white/10 mb-8">
                <input
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  placeholder="Add a note (optional)"
                  className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-full"
                />
              </div>

              {/* Numpad */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {["1","2","3","4","5","6","7","8","9","000","0","⌫"].map(k => (
                  <motion.button
                    key={k}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => {
                      if (k === "⌫") setAmount(prev => prev.slice(0, -1));
                      else if (k === "000") setAmount(prev => prev + "000");
                      else setAmount(prev => prev + k);
                    }}
                    className="h-14 rounded-2xl glass border border-white/5 hover:border-amber-400/30 text-lg font-semibold transition-all"
                  >
                    {k}
                  </motion.button>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={!amount || parseInt(amount) < 1000}
                onClick={() => setStep("confirm")}
                className="w-full py-4 rounded-2xl gold-gradient text-amber-950 font-bold text-base disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                style={{ boxShadow: "0 8px 30px hsl(43 96% 56% / 0.3)" }}
              >
                Continue
              </motion.button>
            </motion.div>
          )}

          {/* Step 3: Confirm */}
          {step === "confirm" && selected && (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <div className="glass rounded-3xl border border-white/10 p-6 mb-6">
                <p className="text-center text-muted-foreground text-sm mb-6">Review your transfer</p>

                <div className="flex flex-col items-center mb-8">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${selected.color} flex items-center justify-center mb-3`}>
                    <span className="text-white font-bold text-2xl">{selected.avatar}</span>
                  </div>
                  <p className="font-bold text-foreground text-lg">{selected.name}</p>
                  <p className="text-muted-foreground text-sm">{selected.number}</p>
                </div>

                <div className="text-center mb-8">
                  <span className="text-amber-400 text-xl">Rp</span>
                  <span className="text-4xl font-black text-foreground ml-2">
                    {parseInt(amount).toLocaleString("id-ID")}
                  </span>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/10">
                  {[
                    { label: "From", value: "LANN Platinum •••• 4829" },
                    { label: "Fee", value: "Rp 0 (Free)" },
                    { label: "Note", value: note || "-" },
                  ].map(row => (
                    <div key={row.label} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{row.label}</span>
                      <span className="text-foreground font-medium">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSend}
                className="w-full py-4 rounded-2xl gold-gradient text-amber-950 font-bold text-base"
                style={{ boxShadow: "0 8px 30px hsl(43 96% 56% / 0.3)" }}
              >
                Confirm & Send
              </motion.button>
            </motion.div>
          )}

          {/* Success */}
          {step === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="flex flex-col items-center text-center pt-16"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-24 h-24 rounded-full gold-gradient flex items-center justify-center mb-6"
                style={{ boxShadow: "0 0 60px hsl(43 96% 56% / 0.5)" }}
              >
                <CheckCircle2 size={48} className="text-amber-950" />
              </motion.div>
              <h2 className="text-2xl font-black text-foreground mb-2">Payment Sent!</h2>
              <p className="text-muted-foreground mb-2">Successfully transferred</p>
              <p className="text-3xl font-black shimmer-text">Rp {parseInt(amount).toLocaleString("id-ID")}</p>
              <p className="text-muted-foreground mt-2">to {selected?.name}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
