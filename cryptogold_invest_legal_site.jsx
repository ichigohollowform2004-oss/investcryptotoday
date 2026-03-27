import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Bitcoin, Gem, TrendingUp, BookOpen, Mail, ChevronRight, Wallet, AlertTriangle } from "lucide-react";

export default function CryptoGoldInvestLegalSite() {
  const [email, setEmail] = useState("");
  const [btcUnits, setBtcUnits] = useState(0.05);
  const [goldGrams, setGoldGrams] = useState(10);

  // Demo values only — no live prices, no payments, no deposits.
  const btcPrice = 94500;
  const goldPricePerGram = 105;

  const btcValue = useMemo(() => (btcUnits * btcPrice).toFixed(2), [btcUnits]);
  const goldValue = useMemo(() => (goldGrams * goldPricePerGram).toFixed(2), [goldGrams]);
  const totalValue = useMemo(
    () => (Number(btcValue) + Number(goldValue)).toFixed(2),
    [btcValue, goldValue]
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <section className="border-b border-white/10 bg-gradient-to-b from-zinc-900 to-zinc-950">
        <div className="mx-auto max-w-7xl px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-yellow-500/10 p-2 ring-1 ring-yellow-500/30">
              <TrendingUp className="h-6 w-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-lg font-semibold tracking-wide">CryptoGold Invest</p>
              <p className="text-xs text-zinc-400">Education • Tracking • Affiliate referrals</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Badge variant="secondary" className="bg-white/5 text-zinc-200 hover:bg-white/5">
              No custody of funds
            </Badge>
            <Button className="rounded-2xl bg-yellow-500 text-black hover:bg-yellow-400">Get Started</Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <Badge className="mb-4 rounded-full bg-yellow-500/15 text-yellow-300 hover:bg-yellow-500/15">
              Safe business model
            </Badge>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Build trust with a clean <span className="text-yellow-400">Bitcoin + Gold</span> website.
            </h1>
            <p className="mt-5 max-w-xl text-base text-zinc-300 sm:text-lg">
              This version is made for legal use: educational content, demo tracking, newsletter growth,
              and referral links to third-party platforms. It does not accept deposits or hold user money.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button className="rounded-2xl bg-yellow-500 px-6 text-black hover:bg-yellow-400">
                Explore Demo <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" className="rounded-2xl border-white/15 bg-transparent text-white hover:bg-white/5">
                Read Disclaimer
              </Button>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-zinc-400">Model</p>
                <p className="mt-1 font-semibold">Affiliate + Premium</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-zinc-400">Use case</p>
                <p className="mt-1 font-semibold">Education & tracking</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-zinc-400">Risk control</p>
                <p className="mt-1 font-semibold">No user fund handling</p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="rounded-3xl border-white/10 bg-white/5 shadow-2xl shadow-black/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl text-white">
                  <Wallet className="h-6 w-6 text-yellow-400" /> Demo portfolio tracker
                </CardTitle>
                <CardDescription className="text-zinc-400">
                  Example only. This is not a deposit system and does not move money.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-zinc-900 p-4 ring-1 ring-white/10">
                    <div className="flex items-center gap-2">
                      <Bitcoin className="h-5 w-5 text-yellow-400" />
                      <p className="font-medium">Bitcoin</p>
                    </div>
                    <label className="mt-4 block text-sm text-zinc-400">BTC amount</label>
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      value={btcUnits}
                      onChange={(e) => setBtcUnits(Number(e.target.value))}
                      className="mt-2 rounded-2xl border-white/10 bg-zinc-950"
                    />
                    <p className="mt-3 text-sm text-zinc-400">Demo price: ${btcPrice.toLocaleString()}</p>
                    <p className="mt-1 text-lg font-semibold">Value: ${btcValue}</p>
                  </div>

                  <div className="rounded-2xl bg-zinc-900 p-4 ring-1 ring-white/10">
                    <div className="flex items-center gap-2">
                      <Gem className="h-5 w-5 text-yellow-400" />
                      <p className="font-medium">Gold</p>
                    </div>
                    <label className="mt-4 block text-sm text-zinc-400">Gold in grams</label>
                    <Input
                      type="number"
                      min="0"
                      step="1"
                      value={goldGrams}
                      onChange={(e) => setGoldGrams(Number(e.target.value))}
                      className="mt-2 rounded-2xl border-white/10 bg-zinc-950"
                    />
                    <p className="mt-3 text-sm text-zinc-400">Demo price: ${goldPricePerGram}/g</p>
                    <p className="mt-1 text-lg font-semibold">Value: ${goldValue}</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/10 p-5">
                  <p className="text-sm text-yellow-200">Estimated combined value</p>
                  <p className="mt-2 text-3xl font-bold text-white">${totalValue}</p>
                  <p className="mt-2 text-sm text-zinc-300">
                    This section is for demo tracking only. To invest, users must go to a licensed third-party platform.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button className="rounded-2xl bg-yellow-500 text-black hover:bg-yellow-400">
                    Go to Bitcoin Partner
                  </Button>
                  <Button variant="outline" className="rounded-2xl border-white/15 bg-transparent text-white hover:bg-white/5">
                    Go to Gold Partner
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "No deposit handling",
              text: "Users should never send money to you directly through this site for investment purposes.",
            },
            {
              icon: BookOpen,
              title: "Education first",
              text: "Use guides, explainers, and beginner content to build trust and attract traffic.",
            },
            {
              icon: TrendingUp,
              title: "Make money legally",
              text: "Earn through referral links, premium newsletters, or paid market commentary.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card className="h-full rounded-3xl border-white/10 bg-white/5">
                <CardContent className="p-6">
                  <item.icon className="h-8 w-8 text-yellow-400" />
                  <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-300">{item.text}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="rounded-3xl border-white/10 bg-white/5">
            <CardHeader>
              <CardTitle className="text-white">How this site should work</CardTitle>
              <CardDescription className="text-zinc-400">Simple and safe flow</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                "Visitor reads your beginner guide",
                "Visitor checks demo portfolio tools",
                "Visitor clicks your referral partner link",
                "You earn through affiliate or premium content",
              ].map((step, idx) => (
                <div key={step} className="rounded-2xl border border-white/10 bg-zinc-900 p-4">
                  <p className="text-xs text-zinc-500">Step {idx + 1}</p>
                  <p className="mt-2 text-sm font-medium text-zinc-100">{step}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-red-500/20 bg-red-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <AlertTriangle className="h-5 w-5 text-red-300" /> Important
              </CardTitle>
              <CardDescription className="text-red-100/80">
                Do not add these features unless you have proper legal approval and licensing.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-red-50/90">
              <p>• No user deposit form</p>
              <p>• No payout promise</p>
              <p>• No fake returns calculator that misleads people</p>
              <p>• No bank collection flow for “investment” money</p>
              <p>• No wording that suggests guaranteed profit</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <Card className="rounded-3xl border-white/10 bg-gradient-to-r from-zinc-900 to-zinc-800">
          <CardContent className="grid gap-6 p-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-3xl font-bold">Grow an audience, not a legal problem.</h2>
              <p className="mt-3 max-w-2xl text-zinc-300">
                Collect emails, send market updates, publish beginner guides, and send users to licensed partners.
                That is the safer way to build a business around crypto and gold.
              </p>
            </div>
            <div className="w-full max-w-md space-y-3">
              <div className="flex gap-3">
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email for newsletter"
                  className="rounded-2xl border-white/10 bg-zinc-950"
                />
                <Button className="rounded-2xl bg-yellow-500 text-black hover:bg-yellow-400">
                  <Mail className="mr-2 h-4 w-4" /> Join
                </Button>
              </div>
              <p className="text-xs text-zinc-400">
                Example email form only. Connect this to your email platform later.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
