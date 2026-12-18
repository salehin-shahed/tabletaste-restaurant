"use strict";

const $ = (id) => document.getElementById(id);
const money = (n) => "£" + n.toFixed(2);
const tray = new Map(); // dishId -> quantity
let activeCategory = "All";
let selectedTime = "";

function loadBookings() {
  try { return JSON.parse(localStorage.getItem("tabletaste-bookings") || "[]"); }
  catch { return []; }
}
function saveBookings(list) { localStorage.setItem("tabletaste-bookings", JSON.stringify(list)); }

/* ---------- Specials + menu ---------- */
function renderSpecials() {
  const top = [...MENU].sort((a, b) => b.rating - a.rating || b.price - a.price).slice(0, 3);
  $("specials").innerHTML = top.map((d) => `
    <div class="special"><div><strong>${d.name}</strong><span>${d.category} · ★ ${d.rating.toFixed(1)}</span></div>
    <b>${money(d.price)}</b></div>`).join("");
}

function renderTabs() {
  $("categoryTabs").innerHTML = CATEGORIES.map((c) =>
    `<button type="button" role="tab" data-cat="${c}" aria-selected="${c === activeCategory}" class="${c === activeCategory ? "active" : ""}">${c}</button>`).join("");
  $("categoryTabs").querySelectorAll("button").forEach((btn) =>
    btn.addEventListener("click", () => { activeCategory = btn.dataset.cat; renderTabs(); renderMenu(); }));
}

function visibleDishes() {
  const q = $("searchInput").value.trim().toLowerCase();
  const diet = $("dietSelect").value;
  const sort = $("sortSelect").value;
  let list = MENU.filter((d) =>
    (activeCategory === "All" || d.category === activeCategory) &&
    (diet === "all" || d.tags.includes(diet)) &&
    (!q || (d.name + " " + d.desc + " " + d.category + " " + d.tags.join(" ")).toLowerCase().includes(q)));
  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  else list.sort((a, b) => b.rating - a.rating);
  return list;
}

function renderMenu() {
  const list = visibleDishes();
  $("resultLine").textContent = list.length + (list.length === 1 ? " dish" : " dishes") +
    (activeCategory === "All" ? " across the whole menu" : " in " + activeCategory);
  $("menuEmpty").hidden = list.length > 0;
  $("menuGrid").innerHTML = list.map((d) => `
    <article class="dish">
      <div class="dish-top"><span class="cat">${d.category}</span><span class="rating">★ ${d.rating.toFixed(1)}</span></div>
      <h3>${d.name}</h3><p>${d.desc}</p>
      <div class="tags">${d.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      <div class="dish-foot">
        <div><strong>${money(d.price)}</strong><small>${d.kcal} kcal · ~${d.minutes} min</small></div>
        <button type="button" class="add-btn" data-add="${d.id}">${tray.has(d.id) ? "Add another (" + tray.get(d.id) + ")" : "Add to tray"}</button>
      </div>
    </article>`).join("");
  $("menuGrid").querySelectorAll("[data-add]").forEach((btn) =>
    btn.addEventListener("click", () => { tray.set(btn.dataset.add, (tray.get(btn.dataset.add) || 0) + 1); renderTray(); renderMenu(); }));
}

/* ---------- Tray / bill ---------- */
function renderTray() {
  const items = [...tray.entries()].map(([id, qty]) => ({ dish: MENU.find((d) => d.id === id), qty })).filter((x) => x.dish);
  const count = items.reduce((s, x) => s + x.qty, 0);
  const subtotal = items.reduce((s, x) => s + x.dish.price * x.qty, 0);
  const service = subtotal * SERVICE_RATE;
  const total = subtotal + service;
  const party = Math.max(1, parseInt($("partySize").value, 10) || 1);
  $("trayCount").textContent = count;
  $("trayEmpty").hidden = items.length > 0;
  $("trayItems").innerHTML = items.map(({ dish, qty }) => `
    <div class="tray-item"><div><strong>${dish.name}</strong><small>${money(dish.price)} each</small></div>
      <div class="qty"><button type="button" data-dec="${dish.id}" aria-label="Remove one ${dish.name}">−</button>
      <span>${qty}</span><button type="button" data-inc="${dish.id}" aria-label="Add one ${dish.name}">+</button></div>
      <b>${money(dish.price * qty)}</b></div>`).join("");
  $("trayItems").querySelectorAll("[data-inc]").forEach((b) => b.addEventListener("click", () => { tray.set(b.dataset.inc, tray.get(b.dataset.inc) + 1); renderTray(); renderMenu(); }));
  $("trayItems").querySelectorAll("[data-dec]").forEach((b) => b.addEventListener("click", () => {
    const next = tray.get(b.dataset.dec) - 1;
    if (next <= 0) tray.delete(b.dataset.dec); else tray.set(b.dataset.dec, next);
    renderTray(); renderMenu();
  }));
  $("billSubtotal").textContent = money(subtotal);
  $("billService").textContent = money(service);
  $("billTotal").textContent = money(total);
  $("billSplit").textContent = money(total / party) + " × " + party;
}

function setTray(open) { $("tray").hidden = !open; $("scrim").hidden = !open; }

/* ---------- Booking ---------- */
function dateOptions() {
  const out = [];
  const today = new Date(); today.setHours(0, 0, 0, 0);
  for (let i = 0; i < 14; i++) {
    const d = new Date(today); d.setDate(today.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) + (i === 0 ? " (today)" : i === 1 ? " (tomorrow)" : "");
    out.push({ iso, label });
  }
  return out;
}

/* Deterministic "already booked" pattern so availability feels real without a server. */
function slotTaken(iso, time) {
  const seed = [...(iso + time)].reduce((s, ch) => s + ch.charCodeAt(0), 0);
  return seed % 5 === 0;
}

function renderSlots() {
  const iso = $("bookingDate").value;
  const mine = loadBookings().filter((b) => b.date === iso).map((b) => b.time);
  selectedTime = "";
  $("slotHint").textContent = "— " + $("bookingDate").selectedOptions[0].textContent;
  $("timeSlots").innerHTML = TIME_SLOTS.map((t) => {
    const taken = slotTaken(iso, t) || mine.includes(t);
    return `<button type="button" class="slot" data-time="${t}" ${taken ? "disabled" : ""}>${t}${taken ? "<small>full</small>" : ""}</button>`;
  }).join("");
  $("timeSlots").querySelectorAll(".slot:not(:disabled)").forEach((btn) =>
    btn.addEventListener("click", () => {
      selectedTime = btn.dataset.time;
      $("timeSlots").querySelectorAll(".slot").forEach((b) => b.classList.toggle("active", b === btn));
    }));
}

function renderBookings() {
  const list = loadBookings().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  $("bookingsEmpty").hidden = list.length > 0;
  $("bookingList").innerHTML = list.map((b) => `
    <article class="booking-card">
      <div><strong>${b.ref}</strong><span>${b.dateLabel} · ${b.time} · ${b.party} guest${b.party > 1 ? "s" : ""} · ${b.area}</span>
      <small>${b.name} · ${b.occasion}${b.traySummary ? " · Pre-order: " + b.traySummary : ""}</small></div>
      <button type="button" class="cancel-btn" data-cancel="${b.ref}">Cancel</button>
    </article>`).join("");
  $("bookingList").querySelectorAll("[data-cancel]").forEach((btn) =>
    btn.addEventListener("click", () => {
      saveBookings(loadBookings().filter((b) => b.ref !== btn.dataset.cancel));
      renderBookings(); renderSlots();
    }));
}

function traySummary() {
  return [...tray.entries()].map(([id, qty]) => {
    const d = MENU.find((x) => x.id === id); return d ? qty + "× " + d.name : "";
  }).filter(Boolean).join(", ");
}

function submitBooking(event) {
  event.preventDefault();
  const name = $("guestName").value.trim();
  const phone = $("guestPhone").value.trim();
  const error = $("formError");
  const problems = [];
  if (name.length < 2) problems.push("Please add your name.");
  if (phone.replace(/\D/g, "").length < 7) problems.push("Please add a valid phone number.");
  if (!selectedTime) problems.push("Please choose an available time.");
  if (problems.length) { error.textContent = problems.join(" "); error.hidden = false; return; }
  error.hidden = true;

  const dateLabel = $("bookingDate").selectedOptions[0].textContent.replace(/ \(today\)| \(tomorrow\)/, "");
  const booking = {
    ref: "TT-" + Math.random().toString(36).slice(2, 7).toUpperCase(),
    name, phone, date: $("bookingDate").value, dateLabel, time: selectedTime,
    party: parseInt($("partySize").value, 10), area: $("seatingArea").value,
    occasion: $("occasion").value, notes: $("bookingNotes").value.trim(),
    traySummary: traySummary(), createdAt: new Date().toISOString()
  };
  const list = loadBookings(); list.push(booking); saveBookings(list);

  $("confirmationText").textContent =
    `${booking.name}, your table for ${booking.party} (${booking.area.toLowerCase()}) is booked for ${booking.dateLabel} at ${booking.time}. Reference ${booking.ref}.`;
  $("confirmationMessage").value =
    `Hello, I'd like to confirm my table booking.\nName: ${booking.name}\nDate: ${booking.dateLabel} at ${booking.time}\nParty: ${booking.party} guests, ${booking.area}\nOccasion: ${booking.occasion}\nReference: ${booking.ref}` +
    (booking.traySummary ? `\nPre-order: ${booking.traySummary}` : "") +
    (booking.notes ? `\nNotes: ${booking.notes}` : "") +
    `\nThank you!`;
  $("confirmation").hidden = false;
  $("copyStatus").textContent = "";
  renderBookings(); renderSlots();
  $("confirmation").scrollIntoView({ behavior: "smooth", block: "center" });
}

/* ---------- Wire up ---------- */
function init() {
  $("statDishes").textContent = MENU.length;
  $("bookingDate").innerHTML = dateOptions().map((d) => `<option value="${d.iso}">${d.label}</option>`).join("");
  renderSpecials(); renderTabs(); renderMenu(); renderTray(); renderSlots(); renderBookings();
  ["searchInput", "dietSelect", "sortSelect"].forEach((id) =>
    $(id).addEventListener("input", renderMenu));
  $("bookingDate").addEventListener("change", renderSlots);
  $("partySize").addEventListener("change", renderTray);
  $("bookingForm").addEventListener("submit", submitBooking);
  $("trayBtn").addEventListener("click", () => setTray(true));
  $("closeTrayBtn").addEventListener("click", () => setTray(false));
  $("scrim").addEventListener("click", () => setTray(false));
  $("trayBookBtn").addEventListener("click", () => { setTray(false); document.getElementById("book").scrollIntoView({ behavior: "smooth" }); });
  $("copyMessageBtn").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("confirmationMessage").value); $("copyStatus").textContent = "Copied."; }
    catch { $("confirmationMessage").select(); $("copyStatus").textContent = "Select the text and copy it manually."; }
  });
}
document.addEventListener("DOMContentLoaded", init);
