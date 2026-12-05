"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, LocateFixed, Store } from "lucide-react";
import Brand from "@/components/Brand";
import Bi from "@/components/Bi";
import SiteMenu from "@/components/SiteMenu";
import { CATEGORIES, PRICE_LEVELS, type CategoryId } from "@/lib/sellers";
import { subtypesOf } from "@/lib/subtypes";
import { PLACES } from "@/lib/places";
import { uid, makeMember } from "@/lib/fake";
import { POINTS } from "@/lib/leaderboard";
import { updateSite } from "@/lib/store";
import type { Contribution, Member, Shop } from "@/lib/data";

type Draft = { name: string; category: CategoryId; sub: string; price: string; area: string; address: string; description: string; hours: string; phone: string; lat: string; lng: string; you: string };

const blank = (): Draft => ({ name: "", category: "food-court", sub: "", price: "", area: "", address: "", description: "", hours: "", phone: "", lat: "", lng: "", you: "" });

/** Public "add a stall" form. Nothing is sent to a server (this build has no database): the stall is saved in this browser like admin edits are. */
export default function AddStallPage() {
  const [d, setD] = useState<Draft>(blank());
  const [error, setError] = useState("");
  const [done, setDone] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);

  const set = (k: keyof Draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setD({ ...d, [k]: e.target.value }); setError(""); };
  const subs = subtypesOf(d.category);

  function fromArea(i: string) {
    const a = PLACES[Number(i)];
    if (!a) return;
    setD({ ...d, area: a.bn, address: d.address || `${a.bn}, ${a.cityBn}`, lat: a.lat.toFixed(6), lng: a.lng.toFixed(6) });
    setError("");
  }

  function locate() {
    if (!navigator.geolocation) return setError("Your browser can't share its location. Pick a place from the list instead.");
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (p) => { setD((x) => ({ ...x, lat: p.coords.latitude.toFixed(6), lng: p.coords.longitude.toFixed(6) })); setLocating(false); setError(""); },
      () => { setLocating(false); setError("Couldn't get your location. Pick a place from the list instead."); },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const name = d.name.trim(), lat = Number(d.lat), lng = Number(d.lng);
    if (name.length < 2) return setError("Enter the stall's name (at least 2 characters).");
    if (!d.sub) return setError("Pick a type. The type gives the stall its map icon.");
    if (!d.lat || !d.lng || !Number.isFinite(lat) || !Number.isFinite(lng)) return setError("Choose where the stall is: pick a place, or use your current location.");
    if (lat < 20.5 || lat > 26.8 || lng < 88.0 || lng > 92.8) return setError("The location must be a spot inside Bangladesh.");
    const t = (v: string) => v.trim() || undefined;
    const now = Date.now();
    const you = d.you.trim();

    const shop: Shop = {
      id: uid(Math.random, "s"), createdAt: now, name, category: d.category, sub: d.sub,
      priceLevel: d.price ? Number(d.price) : undefined,
      area: t(d.area), address: t(d.address), description: t(d.description), hours: t(d.hours), phone: t(d.phone),
      lat: Math.round(lat * 1e6) / 1e6, lng: Math.round(lng * 1e6) / 1e6, listedBy: "public"
    };

    updateSite((data) => {
      let members = data.members, contributions = data.contributions;
      if (you.length >= 2) {
        // re-use a real (non-fake) member with the same name, otherwise create one
        let m: Member | undefined = members.find((x) => !x.fake && x.name === you);
        if (!m) { m = { ...makeMember(Math.random, you), fake: false, area: t(d.area) }; members = [...members, m]; }
        shop.ownerId = m.id;
        const c: Contribution = { id: uid(Math.random, "c"), memberId: m.id, kind: "shop", shopId: shop.id, count: 1, pts: POINTS.shop, ts: now };
        contributions = [...contributions, c];
      }
      return { ...data, shops: [shop, ...data.shops], members, contributions };
    });
    setDone(name);
    setD(blank());
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main className="site-shell">
      <header className="site-nav wrap"><Brand /><SiteMenu /></header>
      <section className="page-main wrap">
        <Link className="back-link" href="/"><ArrowLeft size={14} /> <Bi bn="ম্যাপে ফিরুন" en="Back to the map" /></Link>
        <div className="page-heading"><div>
          <div className="section-kicker">ADD A STALL</div>
          <h1><Bi bn="নতুন স্টল যোগ করুন" en="Add a stall" /></h1>
          <p><Bi bn="চেনা কোনো দোকান বা স্টল ম্যাপে যোগ করুন। প্রতিটি স্টলের জন্য ২০ পয়েন্ট।" en="Know a stall that isn't on the map? Add it. Each stall earns 20 leaderboard points." sep=" — " /></p>
        </div></div>

        {done && (
          <div className="ad-ok" role="status">
            <Check size={14} /> <Bi bn={`“${done}” যোগ হয়েছে।`} en={`“${done}” was added.`} sep=" · " />{" "}
            <Link href="/" style={{ textDecoration: "underline" }}><Bi bn="ম্যাপে দেখুন" en="See it on the map" /></Link>
          </div>
        )}

        <form className="result-card" onSubmit={submit} noValidate>
          <div className="ad-form">
            <label className="wide"><Bi bn="স্টলের নাম *" en="Stall name *" /><input value={d.name} maxLength={100} onChange={set("name")} required /></label>
            <label><Bi bn="ক্যাটাগরি" en="Category" />
              <select value={d.category} onChange={(e) => { setD({ ...d, category: e.target.value as CategoryId, sub: "" }); setError(""); }}>
                {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.bn} · {c.label}</option>)}
              </select>
            </label>
            <label><Bi bn="ধরন * (ম্যাপের আইকন)" en="Type * (map icon)" />
              <select value={d.sub} onChange={set("sub")}>
                <option value="">Choose a type…</option>
                {subs.map((x) => <option key={x.id} value={x.id}>{x.bn} · {x.en}</option>)}
              </select>
            </label>
            <label><Bi bn="দাম" en="Price" />
              <select value={d.price} onChange={set("price")}>
                <option value="">Not set</option>
                {PRICE_LEVELS.map((p) => <option key={p.n} value={p.n}>{p.sign} {p.bn} · {p.label}</option>)}
              </select>
            </label>

            <label className="wide"><Bi bn="কোথায়? এলাকা বেছে নিন *" en="Where is it? Pick an area *" />
              <select value="" onChange={(e) => fromArea(e.target.value)}>
                <option value="">{d.area ? `Selected: ${d.area}` : "Pick a place in Bangladesh…"}</option>
                {PLACES.map((a, i) => <option key={`${a.city}-${a.en}`} value={i}>{a.cityBn} · {a.bn} · {a.en}</option>)}
              </select>
            </label>
            <div className="ad-actions wide">
              <button type="button" className="detail-link" onClick={locate} disabled={locating}><LocateFixed size={14} /> {locating ? "Locating…" : "Use my current location"}</button>
            </div>
            <label><Bi bn="অক্ষাংশ" en="Latitude" /><input inputMode="decimal" value={d.lat} onChange={set("lat")} /></label>
            <label><Bi bn="দ্রাঘিমাংশ" en="Longitude" /><input inputMode="decimal" value={d.lng} onChange={set("lng")} /></label>
            <label><Bi bn="এলাকা" en="Area" /><input value={d.area} onChange={set("area")} /></label>
            <label className="wide"><Bi bn="ঠিকানা" en="Address" /><input value={d.address} onChange={set("address")} /></label>
            <label><Bi bn="খোলার সময়" en="Hours" /><input value={d.hours} onChange={set("hours")} placeholder="e.g. 4pm – 11pm" /></label>
            <label><Bi bn="ফোন" en="Phone" /><input inputMode="tel" value={d.phone} onChange={set("phone")} /></label>
            <label className="wide"><Bi bn="বিবরণ" en="Description" /><textarea rows={3} maxLength={400} value={d.description} onChange={set("description")} /></label>
            <label className="wide"><Bi bn="আপনার নাম (লিডারবোর্ডের জন্য, ঐচ্ছিক)" en="Your name (for the leaderboard, optional)" /><input value={d.you} maxLength={60} onChange={set("you")} /></label>

            {error && <div className="inline-error wide" role="alert" style={{ margin: 0 }}>{error}</div>}
            <div className="ad-actions wide">
              <button type="submit" className="primary-cta"><Store size={14} /> <Bi bn="স্টল যোগ করুন" en="Add stall" /></button>
            </div>
          </div>
          <p className="disclaimer">
            <Bi bn="এই সংস্করণে কোনো ডাটাবেস নেই, তাই যোগ করা স্টল আপাতত এই ব্রাউজারেই সেভ হয়। অ্যাডমিন প্রকাশ করলে সবাই দেখতে পাবে।" en="This build has no database, so a stall you add is saved in this browser. Everyone sees it once the admin publishes it." sep=" — " />
          </p>
        </form>
      </section>
    </main>
  );
}
