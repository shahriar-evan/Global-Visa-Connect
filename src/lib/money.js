"use client";

import { createContext, createElement, useContext, useEffect, useMemo, useState } from "react";

const SYMBOL = { $: "USD", US$: "USD", "£": "GBP", "€": "EUR", A$: "AUD", AU$: "AUD", C$: "CAD", CA$: "CAD", RM: "MYR" };
const SIGN = { USD: "$", GBP: "£", EUR: "€", AUD: "A$", CAD: "C$", MYR: "RM " };
// Used until the day's rates arrive, or when they cannot be fetched.
const ROUGH = { USD: 1, GBP: 0.76, EUR: 0.88, AUD: 1.52, CAD: 1.39, MYR: 4.2, BDT: 122 };

export const codeOf = (currency) => {
  const c = String(currency || "$").trim().toUpperCase();
  return SYMBOL[c] || (ROUGH[c] ? c : "USD");
};

const round = (n) => (n >= 1000 ? Math.round(n / 100) * 100 : Math.round(n / 10) * 10);
const lakh = (n) => (n / 100000).toLocaleString("en", { maximumFractionDigits: 1 });

const Money = createContext(null);

export function MoneyProvider({ children }) {
  const [rates, setRates] = useState(ROUGH);
  const [taka, setTaka] = useState(false);

  useEffect(() => {
    setTaka(localStorage.getItem("gvc-taka") === "1");
    fetch("https://open.er-api.com/v6/latest/USD")
      .then((r) => r.json())
      .then((d) => d?.rates?.BDT && setRates({ ...ROUGH, ...d.rates }))
      .catch(() => {});
  }, []);

  const value = useMemo(() => {
    const usd = (amount, code) => amount / (rates[code] || 1);
    return {
      usd,
      taka,
      setTaka: (on) => {
        setTaka(on);
        localStorage.setItem("gvc-taka", on ? "1" : "0");
      },
      // One amount, in the university's own currency or in taka.
      one: (amount, code) => (taka ? `৳${lakh(usd(amount, code) * rates.BDT)} lakh` : `${SIGN[code] || "$"}${amount.toLocaleString("en")}`),
      range(u) {
        const same = u.max <= u.min;
        if (taka) {
          const [a, b] = [u.min, u.max].map((n) => lakh(usd(n, u.code) * rates.BDT));
          return `৳${same || a === b ? a : `${a} to ${b}`} lakh`;
        }
        const s = SIGN[u.code] || "$";
        return same ? `${s}${u.min.toLocaleString("en")}` : `${s}${u.min.toLocaleString("en")} to ${u.max.toLocaleString("en")}`;
      },
      budget: (n) => (taka ? `৳${lakh(n * rates.BDT)} lakh` : `$${round(n).toLocaleString("en")}`),
    };
  }, [rates, taka]);

  return createElement(Money.Provider, { value }, children);
}

export const useMoney = () => useContext(Money);

export const cheapest = (list, usd) => list.filter((u) => u.min).reduce((a, u) => (!a || usd(u.min, u.code) < usd(a.min, a.code) ? u : a), null);
