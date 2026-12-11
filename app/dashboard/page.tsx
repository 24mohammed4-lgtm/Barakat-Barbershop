"use client";

import { useState, useEffect } from "react";

const SUPABASE_URL = "https:/ufjelpmifkbygpdraltg.supabase.co";
const SUPABASE_KEY = "sb_publishable_YRWc9zw8svUmEImQ5jHBWg_uHPNquFZ";
const ADMIN_PIN = "2026";

interface Customer {
  id: number;
  phone: string;
  name: string;
  cuts_count: number;
  last_visit: string;
}

export default function Dashboard() {
  const [pin, setPin] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const headers = {
    apikey: SUPABASE_KEY,
    Authorization: "Bearer " + SUPABASE_KEY,
    "Content-Type": "application/json",
    Prefer: "return=representation",
  };

  async function fetchCustomers() {
    setLoading(true);
    try {
      const res = await fetch(SUPABASE_URL + "/rest/v1/customers?order=last_visit.desc", { headers });
      const data = await res.json();
      if (Array.isArray(data)) setCustomers(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (unlocked) fetchCustomers();
  }, [unlocked]);

  async function addCustomer(e: React.FormEvent) {
    e.preventDefault();
    if (!newName || !newPhone) return;
    await fetch(SUPABASE_URL + "/rest/v1/customers", {
      method: "POST",
      headers,
      body: JSON.stringify({ name: newName, phone: newPhone, cuts_count: 1 }),
    });
    setNewName("");
    setNewPhone("");
    fetchCustomers();
  }

  async function updateCuts(customer: Customer, change: number) {
    const updated = Math.max(0, customer.cuts_count + change);
    await fetch(SUPABASE_URL + "/rest/v1/customers?id=eq." + customer.id, {
      method: "PATCH",
      headers,
      body: JSON.stringify({ cuts_count: updated, last_visit: new Date().toISOString() }),
    });
    fetchCustomers();
  }

  if (!unlocked) {
    return (
      <main className="content" style={{ maxWidth: 420, margin: "4rem auto", textAlign: "center" }}>
        <div className="booking">
          <h2>لوحة إدارة صالون لَمْسَة فَنّ ✂️</h2>
          <p style={{ marginBottom: "1rem", opacity: 0.8 }}>أدخل الرقم السري الخاص بالحلاق</p>
          <input
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="الرقم السري (2026)"
            style={{ textAlign: "center", fontSize: "1.2rem", marginBottom: "1rem" }}
          />
          <button onClick={() => (pin === ADMIN_PIN ? setUnlocked(true) : alert("الرقم السري غير صحيح"))}>
            دخول الإدارة
          </button>
        </div>
      </main>
    );
  }

  const filtered = customers.filter(
    (c) => c.name.includes(search) || c.phone.includes(search)
  );

  return (
    <main className="content" style={{ maxWidth: 700, margin: "2rem auto" }}>
      <header style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1>إدارة الزبائن والولاء — لَمْسَة فَنّ</h1>
        <p style={{ opacity: 0.8 }}>كل 5 حلاقات مدفوعة = السادسة مجاناً ★</p>
      </header>

      <form className="booking" onSubmit={addCustomer} style={{ marginBottom: "2rem" }}>
        <h3>إضافة زبون جديد (+1 حلاقة)</h3>
        <div className="two">
          <input required placeholder="اسم الزبون" value={newName} onChange={(e) => setNewName(e.target.value)} />
          <input required type="tel" placeholder="رقم الهاتف (07...)" value={newPhone} onChange={(e) => setNewPhone(e.target.value)} />
        </div>
        <button type="submit">حفظ الزبون وتسجيل أول حلاقة</button>
      </form>

      <div className="booking">
        <h3>سجل الزبائن ({customers.length})</h3>
        <input
          placeholder="ابحث بالاسم أو رقم الهاتف..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginBottom: "1rem" }}
        />

        {loading && <p>جاري تحميل البيانات...</p>}

        <div style={{ display: "grid", gap: "1rem" }}>
          {filtered.map((c) => {
            const remainder = c.cuts_count % 5;
            const isFreeNext = c.cuts_count > 0 && remainder === 0;
            return (
              <div key={c.id} className="info-card" style={{ textAlign: "right", padding: "1rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <strong style={{ fontSize: "1.1rem" }}>{c.name}</strong>
                    <p style={{ margin: "0.2rem 0", opacity: 0.85 }}>{c.phone}</p>
                  </div>
                  <div style={{ textAlign: "left" }}>
                    <span style={{ fontWeight: "bold", color: isFreeNext ? "#4ade80" : "#d4af37" }}>
                      {isFreeNext ? "🎉 الحلاقة القادمة مجانية!" : `الرصيد: ${remainder} من 5`}
                    </span>
                    <p style={{ fontSize: "0.85rem", opacity: 0.7 }}>إجمالي الزيارات: {c.cuts_count}</p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.8rem" }}>
                  <button type="button" onClick={() => updateCuts(c, 1)} style={{ flex: 1 }}>
                    +1 حلاقة جديدة
                  </button>
                  <button
                    type="button"
                    onClick={() => updateCuts(c, -1)}
                    style={{ background: "#333", color: "#fff", padding: "0.5rem 1rem" }}
                  >
                    -1
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
