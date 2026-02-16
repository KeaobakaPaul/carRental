import { useState, useEffect } from "react";
import corolla from "./images/corolla.jpg";
import civic from "./images/civic.jpg";
import bmw from "./images/bmw.jpg";
import mercedes from "./images/mercedes.jpg";
import explorer from "./images/explorer.jpg";
import rav4 from "./images/rav4.jpg";
import tesla from "./images/tesla.jpg";
import leaf from "./images/leaf.jpg";
import transporter from "./images/transporter.jpg";
import porsche from "./images/porsche.jpg";


const CAR_FLEET = [
  { id: 1, name: "Toyota Corolla", category: "Economy", seats: 5, transmission: "Auto", fuel: "Petrol", pricePerDay: 650, image: corolla, mileage: "Unlimited", features: ["AC", "Bluetooth", "USB"], available: true },
  { id: 2, name: "Honda Civic", category: "Economy", seats: 5, transmission: "Manual", fuel: "Petrol", pricePerDay: 580, image: civic, mileage: "Unlimited", features: ["AC", "Bluetooth"], available: true },
  { id: 3, name: "BMW 3 Series", category: "Premium", seats: 5, transmission: "Auto", fuel: "Petrol", pricePerDay: 1800, image: bmw, mileage: "200km/day", features: ["AC", "Navigation", "Leather", "Sunroof"], available: true },
  { id: 4, name: "Mercedes C-Class", category: "Premium", seats: 5, transmission: "Auto", fuel: "Petrol", pricePerDay: 2100, image: mercedes, mileage: "200km/day", features: ["AC", "Navigation", "Leather", "Heated Seats"], available: false },
  { id: 5, name: "Ford Explorer", category: "SUV", seats: 7, transmission: "Auto", fuel: "Petrol", pricePerDay: 1400, image: explorer, mileage: "Unlimited", features: ["AC", "Navigation", "4WD"], available: true },
  { id: 6, name: "Toyota RAV4", category: "SUV", seats: 5, transmission: "Auto", fuel: "Hybrid", pricePerDay: 1250, image: rav4, mileage: "Unlimited", features: ["AC", "Bluetooth", "4WD", "Hybrid"], available: true },
  { id: 7, name: "Tesla Model 3", category: "Electric", seats: 5, transmission: "Auto", fuel: "Electric", pricePerDay: 1650, image: tesla, mileage: "500km/day", features: ["Autopilot", "Navigation", "Premium Sound"], available: true },
  { id: 8, name: "Nissan Leaf", category: "Electric", seats: 5, transmission: "Auto", fuel: "Electric", pricePerDay: 1100, image: leaf, mileage: "250km/day", features: ["AC", "Bluetooth", "Eco Mode"], available: true },
  { id: 9, name: "VW Transporter", category: "Van", seats: 9, transmission: "Manual", fuel: "Diesel", pricePerDay: 1550, image: transporter, mileage: "Unlimited", features: ["AC", "Large Boot", "Cargo Space"], available: true },
  { id: 10, name: "Porsche 911", category: "Sports", seats: 2, transmission: "Auto", fuel: "Petrol", pricePerDay: 4500, image: porsche, mileage: "150km/day", features: ["Sport Mode", "Navigation", "Premium Sound"], available: true },
];


const EXTRAS = [
  { id: "gps",       label: "GPS Navigation", price: 120,  icon: "📍" },
  { id: "insurance", label: "Full Insurance", price: 280,  icon: "🛡️" },
  { id: "child",     label: "Child Seat",     price: 90,   icon: "👶" },
  { id: "driver",    label: "Extra Driver",   price: 180,  icon: "👤" },
  { id: "wifi",      label: "Wi-Fi Hotspot",  price: 75,   icon: "📶" },
  { id: "fuel",      label: "Pre-paid Fuel",  price: 450,  icon: "⛽" },
];

const CATEGORIES = ["All", "Economy", "Premium", "SUV", "Electric", "Van", "Sports"];
const todayDate = new Date();
const tomorrowDate = new Date(todayDate); tomorrowDate.setDate(tomorrowDate.getDate() + 1);
const fmt = (d) => d.toISOString().split("T")[0];
const daysBetween = (a, b) => Math.max(1, Math.ceil((new Date(b) - new Date(a)) / 86400000));
const R = (n) => `R ${n.toLocaleString("en-ZA")}`;

function Header({ view, setView, confirmedCount }) {
  return (
    <header style={{ background: "linear-gradient(135deg,#1a1a2e,#0f3460)", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 2px 20px rgba(0,0,0,.4)", position: "sticky", top: 0, zIndex: 100, height: 68, width: "100%", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setView("home")}>
        <span style={{ fontSize: 28 }}>🚗</span>
        <div>
          <div style={{ color: "#e94560", fontWeight: 900, fontSize: 18, letterSpacing: 1 }}>DRIVEAWAY</div>
          <div style={{ color: "#666", fontSize: 9, letterSpacing: 3 }}>CAR RENTALS · SOUTH AFRICA</div>
        </div>
      </div>
      <nav style={{ display: "flex", gap: 4 }}>
        {[["home","Fleet"],["bookings","My Bookings"]].map(([v, label]) => (
          <button key={v} onClick={() => setView(v)} style={{ background: view===v?"#e94560":"transparent", color: view===v?"#fff":"#aaa", border:"none", borderRadius:8, padding:"8px 18px", cursor:"pointer", fontWeight:600, fontSize:14, position:"relative" }}>
            {label}
            {v==="bookings" && confirmedCount>0 && (
              <span style={{ background:"#e94560", color:"#fff", borderRadius:"50%", width:17, height:17, fontSize:9, display:"inline-flex", alignItems:"center", justifyContent:"center", position:"absolute", top:4, right:4, fontWeight:700 }}>{confirmedCount}</span>
            )}
          </button>
        ))}
      </nav>
    </header>
  );
}

function Hero({ onSearch }) {
  const [pickup, setPickup] = useState(fmt(todayDate));
  const [dropoff, setDropoff] = useState(fmt(tomorrowDate));
  const iStyle = { background:"rgba(3, 62, 62, 0.32)", border:"1px solid rgba(255,255,255,.15)", borderRadius:10, color:"#fff", padding:"11px 14px", fontSize:14, width:"100%", outline:"none", cursor:"pointer", boxSizing:"border-box" };
  return (
    <div style={{ background:"linear-gradient(135deg,#1a1a2e 0%,#16213e 60%,#0f3460 100%)", padding:"70px 32px 80px", textAlign:"center", width:"100%", boxSizing:"border-box" }}>
      <div style={{ maxWidth:800, margin:"0 auto" }}>
        <div style={{ color:"#e94560", fontWeight:700, fontSize:11, letterSpacing:4, marginBottom:14 }}>PREMIUM CAR RENTAL · SOUTH AFRICA</div>
        <h1 style={{ color:"#fff", fontSize:"clamp(28px,5vw,56px)", fontWeight:900, lineHeight:1.1, margin:"0 0 16px" }}>
          Drive Your Dream Car<br /><span style={{ color:"#e94560" }}>Anywhere, Anytime</span>
        </h1>
        <p style={{ color:"#8892a4", fontSize:16, marginBottom:40, lineHeight:1.6 }}>Choose from 10+ premium vehicles. Free cancellation. No hidden fees. Prices in ZAR.</p>
        <div style={{ background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.1)", borderRadius:18, padding:"26px", display:"grid", gridTemplateColumns:"1fr 1fr auto", gap:16, alignItems:"end", maxWidth:620, margin:"0 auto" }}>
          <div style={{ textAlign:"left" }}>
            <label style={{ color:"#8892a4", fontSize:10, fontWeight:700, letterSpacing:1, display:"block", marginBottom:7 }}>PICKUP DATE</label>
            <input type="date" value={pickup} min={fmt(todayDate)} onChange={e=>setPickup(e.target.value)} style={iStyle}/>
          </div>
          <div style={{ textAlign:"left" }}>
            <label style={{ color:"#8892a4", fontSize:10, fontWeight:700, letterSpacing:1, display:"block", marginBottom:7 }}>RETURN DATE</label>
            <input type="date" value={dropoff} min={pickup} onChange={e=>setDropoff(e.target.value)} style={iStyle}/>
          </div>
          <button onClick={() => onSearch(pickup, dropoff)} style={{ background:"linear-gradient(135deg,#e94560,#c73652)", color:"#fff", border:"none", borderRadius:10, padding:"11px 24px", fontWeight:700, fontSize:14, cursor:"pointer", height:44, whiteSpace:"nowrap" }}>Search →</button>
        </div>
        <div style={{ display:"flex", justifyContent:"center", gap:36, marginTop:36, flexWrap:"wrap" }}>
          {[["🚗","10+ Models"],["⭐","4.9 Rating"],["🔒","Secure Pay"],["🔄","Free Cancel"],["🇿🇦","ZAR Pricing"]].map(([icon,text]) => (
            <div key={text} style={{ textAlign:"center" }}><div style={{ fontSize:20 }}>{icon}</div><div style={{ color:"#8892a4", fontSize:11, marginTop:4 }}>{text}</div></div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CarCard({ car, onSelect, searchDates }) {
  const days = searchDates ? daysBetween(searchDates.pickup, searchDates.dropoff) : 1;
  return (
    <div onClick={() => car.available && onSelect(car)}
      style={{ background:"linear-gradient(145deg,#1e2140,#1a1a2e)", border:"1px solid rgba(255,255,255,.07)", borderRadius:16, overflow:"hidden", cursor:car.available?"pointer":"not-allowed", transition:"all .25s", opacity:car.available?1:.5, position:"relative", display:"flex", flexDirection:"column" }}
      onMouseEnter={e => { if(car.available){e.currentTarget.style.transform="translateY(-5px)";e.currentTarget.style.borderColor="#e94560";e.currentTarget.style.boxShadow="0 12px 40px rgba(233,69,96,.2)"}}}
      onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.borderColor="rgba(255,255,255,.07)";e.currentTarget.style.boxShadow="none"}}
    >
      {!car.available && <div style={{ position:"absolute", top:12, right:12, background:"#e94560", color:"#fff", fontSize:9, fontWeight:700, padding:"3px 8px", borderRadius:4, letterSpacing:1 }}>UNAVAILABLE</div>}
      <div style={{ height:180, overflow:"hidden" }}>
  <img 
    src={car.image} 
    alt={car.name}
    style={{ 
      width:"100%", 
      height:"100%", 
      objectFit:"cover",
      display:"block"
    }} 
  />
</div>

      <div style={{ padding:"16px 20px 20px", flex:1, display:"flex", flexDirection:"column" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
          <div>
            <div style={{ color:"#fff", fontWeight:700, fontSize:15 }}>{car.name}</div>
            <div style={{ color:"#e94560", fontSize:10, fontWeight:600, marginTop:2 }}>{car.category}</div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ color:"#e94560", fontWeight:800, fontSize:17 }}>{R(car.pricePerDay)}</div>
            <div style={{ color:"#444", fontSize:10 }}>/day</div>
          </div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"6px 12px", margin:"10px 0", color:"#8892a4", fontSize:12 }}>
          <span>👤 {car.seats} seats</span><span>⚙️ {car.transmission}</span>
          <span>⛽ {car.fuel}</span><span>🛣️ {car.mileage}</span>
        </div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:14 }}>
          {car.features.slice(0,3).map(f=><span key={f} style={{ background:"rgba(255,255,255,.06)", color:"#8892a4", fontSize:10, padding:"2px 8px", borderRadius:4 }}>{f}</span>)}
        </div>
        {searchDates && daysBetween(searchDates.pickup,searchDates.dropoff)>1 && (
          <div style={{ color:"#aaa", fontSize:12, marginBottom:12 }}>{days} days · <span style={{ color:"#e94560", fontWeight:700 }}>{R(car.pricePerDay*days)} total</span></div>
        )}
        <div style={{ marginTop:"auto" }}>
          <button disabled={!car.available} style={{ width:"100%", background:car.available?"linear-gradient(135deg,#e94560,#c73652)":"#2a2a3a", color:"#fff", border:"none", borderRadius:8, padding:"10px", fontWeight:700, fontSize:13, cursor:car.available?"pointer":"not-allowed" }}>
            {car.available ? "Book Now →" : "Not Available"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Fleet({ onSelectCar, searchDates }) {
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("price");
  const [avail, setAvail] = useState(false);
  const cars = CAR_FLEET.filter(c => (cat==="All"||c.category===cat) && (!avail||c.available)).sort((a,b) => sort==="price"?a.pricePerDay-b.pricePerDay:a.name.localeCompare(b.name));
  return (
    <section style={{ width:"100%", boxSizing:"border-box", padding:"40px 32px" }}>
      <div style={{ maxWidth:1600, margin:"0 auto" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:14, marginBottom:26 }}>
          <div>
            <h2 style={{ color:"#fff", fontWeight:800, fontSize:22, margin:0 }}>Our Fleet</h2>
            <p style={{ color:"#8892a4", fontSize:13, margin:"4px 0 0" }}>{cars.length} vehicles available · Prices in ZAR</p>
          </div>
          <div style={{ display:"flex", gap:12, alignItems:"center", flexWrap:"wrap" }}>
            <label style={{ color:"#8892a4", fontSize:13, display:"flex", alignItems:"center", gap:7, cursor:"pointer" }}>
              <input type="checkbox" checked={avail} onChange={e=>setAvail(e.target.checked)}/> Available only
            </label>
            <select value={sort} onChange={e=>setSort(e.target.value)} style={{ background:"#1e2140", border:"1px solid rgba(255,255,255,.1)", color:"#ccc", padding:"7px 14px", borderRadius:8, fontSize:13, cursor:"pointer" }}>
              <option value="price">Price ↑</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:28 }}>
          {CATEGORIES.map(c=>(
            <button key={c} onClick={()=>setCat(c)} style={{ background:cat===c?"#e94560":"rgba(255,255,255,.05)", color:cat===c?"#fff":"#8892a4", border:cat===c?"none":"1px solid rgba(255,255,255,.08)", borderRadius:20, padding:"6px 16px", fontSize:13, fontWeight:600, cursor:"pointer", transition:"all .2s" }}>{c}</button>
          ))}
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:22 }}>
          {cars.map(car=><CarCard key={car.id} car={car} onSelect={onSelectCar} searchDates={searchDates}/>)}
        </div>
      </div>
    </section>
  );
}

function BookingModal({ car, searchDates, onConfirm, onClose }) {
  const [pickup, setPickup] = useState(searchDates?.pickup || fmt(todayDate));
  const [dropoff, setDropoff] = useState(searchDates?.dropoff || fmt(tomorrowDate));
  const [extras, setExtras] = useState([]);
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [phone, setPhone] = useState("");
  const [step, setStep] = useState(1);
  const days = daysBetween(pickup, dropoff);
  const extrasTotal = extras.reduce((s,id)=>s+(EXTRAS.find(e=>e.id===id)?.price||0)*days,0);
  const subtotal = car.pricePerDay*days;
  const tax = Math.round((subtotal+extrasTotal)*0.15);
  const total = subtotal+extrasTotal+tax;
  const toggleExtra = id => setExtras(p=>p.includes(id)?p.filter(e=>e!==id):[...p,id]);
  const iStyle = { background:"#0f0f1a", border:"1px solid rgba(255,255,255,.1)", borderRadius:8, color:"#fff", padding:"11px 14px", fontSize:14, width:"100%", outline:"none", boxSizing:"border-box" };
  const lStyle = { color:"#8892a4", fontSize:11, fontWeight:600, display:"block", marginBottom:6 };
  const submit = () => {
    if(!name||!email||!phone){alert("Please fill all required fields");return;}
    // eslint-disable-next-line react-hooks/purity
    onConfirm({ id:Date.now(), car, pickup, dropoff, extras:extras.map(id=>EXTRAS.find(e=>e.id===id)), name, email, phone, days, subtotal, extrasTotal, tax, total, status:"Confirmed", bookedAt:new Date().toLocaleDateString("en-ZA") });
  };
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.9)", zIndex:999, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }} onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{ background:"#1a1a2e", border:"1px solid rgba(255,255,255,.1)", borderRadius:22, width:"100%", maxWidth:700, maxHeight:"92vh", overflowY:"auto" }}>
        <div style={{ padding:"20px 26px", borderBottom:"1px solid rgba(255,255,255,.07)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <div style={{ color:"#fff", fontWeight:800, fontSize:18 }}>Book {car.name}</div>
            <div style={{ color:"#e94560", fontSize:12, marginTop:3 }}>{car.category} · {R(car.pricePerDay)}/day</div>
          </div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,.08)", border:"none", color:"#fff", width:32, height:32, borderRadius:"50%", cursor:"pointer", fontSize:16 }}>✕</button>
        </div>
        <div style={{ display:"flex", padding:"16px 26px", borderBottom:"1px solid rgba(255,255,255,.07)" }}>
          {["Dates","Extras","Details"].map((s,i)=>(
            <div key={s} style={{ flex:1, display:"flex", alignItems:"center" }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", flex:1 }}>
                <div style={{ width:28, height:28, borderRadius:"50%", background:step>i+1?"#22c55e":step===i+1?"#e94560":"rgba(255,255,255,.1)", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, cursor:step>i+1?"pointer":"default" }} onClick={()=>step>i+1&&setStep(i+1)}>{step>i+1?"✓":i+1}</div>
                <div style={{ color:step===i+1?"#fff":"#444", fontSize:11, marginTop:4, fontWeight:600 }}>{s}</div>
              </div>
              {i<2&&<div style={{ height:1, flex:1, background:step>i+1?"#22c55e":"rgba(255,255,255,.08)", marginBottom:16 }}/>}
            </div>
          ))}
        </div>
        <div style={{ padding:26 }}>
          {step===1 && (
            <div>
              <h3 style={{ color:"#fff", fontWeight:700, marginBottom:20 }}>Select Rental Dates</h3>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:18 }}>
                <div><label style={lStyle}>PICKUP DATE</label><input type="date" value={pickup} min={fmt(todayDate)} onChange={e=>setPickup(e.target.value)} style={iStyle}/></div>
                <div><label style={lStyle}>RETURN DATE</label><input type="date" value={dropoff} min={pickup} onChange={e=>setDropoff(e.target.value)} style={iStyle}/></div>
              </div>
              <div style={{ background:"rgba(233,69,96,.08)", border:"1px solid rgba(233,69,96,.2)", borderRadius:10, padding:"14px 16px", color:"#ccc", fontSize:14, marginBottom:20 }}>
                📅 <strong style={{ color:"#fff" }}>{days} day{days!==1?"s":""}</strong> · <strong style={{ color:"#e94560" }}>{R(subtotal)} subtotal</strong>
              </div>
              <button onClick={()=>setStep(2)} style={{ width:"100%", background:"#e94560", color:"#fff", border:"none", borderRadius:10, padding:"13px", fontWeight:700, fontSize:15, cursor:"pointer" }}>Continue →</button>
            </div>
          )}
          {step===2 && (
            <div>
              <h3 style={{ color:"#fff", fontWeight:700, marginBottom:8 }}>Add Extras</h3>
              <p style={{ color:"#8892a4", fontSize:13, marginBottom:20 }}>Enhance your experience · Prices per day in ZAR</p>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:20 }}>
                {EXTRAS.map(ex=>{
                  const on=extras.includes(ex.id);
                  return (<div key={ex.id} onClick={()=>toggleExtra(ex.id)} style={{ background:on?"rgba(233,69,96,.12)":"rgba(255,255,255,.03)", border:`1px solid ${on?"#e94560":"rgba(255,255,255,.08)"}`, borderRadius:12, padding:"14px", cursor:"pointer", transition:"all .2s" }}>
                    <div style={{ display:"flex", justifyContent:"space-between" }}><span style={{ fontSize:20 }}>{ex.icon}</span>{on&&<span style={{ color:"#22c55e", fontSize:16 }}>✓</span>}</div>
                    <div style={{ color:"#fff", fontSize:13, fontWeight:600, marginTop:7 }}>{ex.label}</div>
                    <div style={{ color:"#e94560", fontSize:12, marginTop:3 }}>+{R(ex.price)}/day</div>
                  </div>);
                })}
              </div>
              <div style={{ display:"flex", gap:12 }}>
                <button onClick={()=>setStep(1)} style={{ flex:1, background:"rgba(255,255,255,.08)", color:"#fff", border:"none", borderRadius:10, padding:"12px", fontWeight:600, fontSize:14, cursor:"pointer" }}>← Back</button>
                <button onClick={()=>setStep(3)} style={{ flex:2, background:"#e94560", color:"#fff", border:"none", borderRadius:10, padding:"12px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Continue →</button>
              </div>
            </div>
          )}
          {step===3 && (
            <div>
              <h3 style={{ color:"#fff", fontWeight:700, marginBottom:20 }}>Your Details</h3>
              <div style={{ display:"grid", gap:14, marginBottom:20 }}>
                <div><label style={lStyle}>FULL NAME *</label><input placeholder="John Smith" value={name} onChange={e=>setName(e.target.value)} style={iStyle}/></div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                  <div><label style={lStyle}>EMAIL *</label><input type="email" placeholder="john@example.co.za" value={email} onChange={e=>setEmail(e.target.value)} style={iStyle}/></div>
                  <div><label style={lStyle}>PHONE *</label><input placeholder="+27 82 000 0000" value={phone} onChange={e=>setPhone(e.target.value)} style={iStyle}/></div>
                </div>
              </div>
              <div style={{ background:"rgba(0,0,0,.3)", border:"1px solid rgba(255,255,255,.07)", borderRadius:12, padding:"16px", marginBottom:16 }}>
                <div style={{ color:"#fff", fontWeight:700, marginBottom:12, fontSize:13 }}>ORDER SUMMARY</div>
                {[[`${car.name} × ${days} days`, subtotal], ...extras.map(id=>{const ex=EXTRAS.find(e=>e.id===id);return[`${ex.icon} ${ex.label}`,ex.price*days];}), [`VAT (15%)`, tax]].map(([l,v])=>(
                  <div key={l} style={{ display:"flex", justifyContent:"space-between", color:"#aaa", fontSize:13, marginBottom:7 }}><span>{l}</span><span style={{ color:"#fff" }}>{R(v)}</span></div>
                ))}
                <div style={{ display:"flex", justifyContent:"space-between", borderTop:"1px solid rgba(255,255,255,.1)", paddingTop:10, marginTop:6 }}>
                  <span style={{ color:"#fff", fontWeight:700 }}>TOTAL</span><span style={{ color:"#e94560", fontWeight:800, fontSize:18 }}>{R(total)}</span>
                </div>
              </div>
              <div style={{ display:"flex", gap:12 }}>
                <button onClick={()=>setStep(2)} style={{ flex:1, background:"rgba(255,255,255,.08)", color:"#fff", border:"none", borderRadius:10, padding:"12px", fontWeight:600, fontSize:14, cursor:"pointer" }}>← Back</button>
                <button onClick={submit} style={{ flex:2, background:"linear-gradient(135deg,#22c55e,#16a34a)", color:"#fff", border:"none", borderRadius:10, padding:"12px", fontWeight:700, fontSize:14, cursor:"pointer" }}>✓ Confirm Booking</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SuccessModal({ booking, onClose }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.9)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div style={{ background:"#1a1a2e", border:"1px solid rgba(255,255,255,.1)", borderRadius:22, width:"100%", maxWidth:440, padding:34, textAlign:"center" }}>
        <div style={{ fontSize:64, marginBottom:16 }}>🎉</div>
        <h2 style={{ color:"#22c55e", fontWeight:800, fontSize:22, margin:"0 0 10px" }}>Booking Confirmed!</h2>
        <p style={{ color:"#8892a4", fontSize:14, marginBottom:24, lineHeight:1.7 }}>Your <strong style={{ color:"#fff" }}>{booking.car.name}</strong> is reserved<br/><strong style={{ color:"#fff" }}>{booking.pickup}</strong> → <strong style={{ color:"#fff" }}>{booking.dropoff}</strong></p>
        <div style={{ background:"rgba(34,197,94,.08)", border:"1px solid rgba(34,197,94,.2)", borderRadius:12, padding:"14px 18px", marginBottom:22 }}>
          <div style={{ color:"#8892a4", fontSize:10, marginBottom:4 }}>BOOKING REFERENCE</div>
          <div style={{ color:"#fff", fontWeight:800, fontSize:20, letterSpacing:3 }}>DRIVE-{booking.id.toString().slice(-6)}</div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:22, fontSize:12 }}>
          {[["💰 Total",R(booking.total)],["📅 Pickup",booking.pickup],["🏁 Return",booking.dropoff],["📧 Email",booking.email]].map(([l,v])=>(
            <div key={l} style={{ background:"rgba(255,255,255,.04)", borderRadius:10, padding:"12px", textAlign:"left" }}>
              <div style={{ color:"#555", fontSize:10 }}>{l}</div><div style={{ color:"#fff", fontWeight:600, marginTop:3, fontSize:11 }}>{v}</div>
            </div>
          ))}
        </div>
        <button onClick={onClose} style={{ width:"100%", background:"linear-gradient(135deg,#e94560,#c73652)", color:"#fff", border:"none", borderRadius:12, padding:"13px", fontWeight:700, fontSize:15, cursor:"pointer" }}>View My Bookings →</button>
      </div>
    </div>
  );
}

function BookingsView({ bookings, onCancel }) {
  if(!bookings.length) return (
    <div style={{ maxWidth:560, margin:"100px auto", padding:"0 32px", textAlign:"center" }}>
      <div style={{ fontSize:72, marginBottom:16 }}>📋</div>
      <h2 style={{ color:"#fff", fontWeight:800, fontSize:24 }}>No Bookings Yet</h2>
      <p style={{ color:"#8892a4", fontSize:15 }}>Your rentals will appear here once booked.</p>
    </div>
  );
  const sc = s => s==="Confirmed"?"#22c55e":s==="Cancelled"?"#e94560":"#f59e0b";
  return (
    <div style={{ width:"100%", boxSizing:"border-box", padding:"40px 32px" }}>
      <div style={{ maxWidth:1000, margin:"0 auto" }}>
        <h2 style={{ color:"#fff", fontWeight:800, fontSize:22, marginBottom:24 }}>My Bookings ({bookings.length})</h2>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          {bookings.map(b=>(
            <div key={b.id} style={{ background:"linear-gradient(145deg,#1e2140,#1a1a2e)", border:"1px solid rgba(255,255,255,.07)", borderRadius:18, padding:"20px 26px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12 }}>
                <div style={{ display:"flex", gap:16, alignItems:"center" }}>
                  <span style={{ fontSize:42 }}>{b.car.image}</span>
                  <div>
                    <div style={{ color:"#fff", fontWeight:700, fontSize:16 }}>{b.car.name}</div>
                    <div style={{ color:"#8892a4", fontSize:12, marginTop:2 }}>{b.car.category} · DRIVE-{b.id.toString().slice(-6)}</div>
                    <div style={{ display:"inline-block", background:sc(b.status)+"22", color:sc(b.status), fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:4, marginTop:6 }}>{b.status}</div>
                  </div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ color:"#e94560", fontWeight:800, fontSize:22 }}>{R(b.total)}</div>
                  <div style={{ color:"#555", fontSize:12 }}>{b.days} days incl. VAT</div>
                </div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))", gap:10, marginTop:16, paddingTop:14, borderTop:"1px solid rgba(255,255,255,.05)" }}>
                {[["📅 Pickup",b.pickup],["🏁 Return",b.dropoff],["👤 Name",b.name],["📧 Email",b.email]].map(([l,v])=>(
                  <div key={l}><div style={{ color:"#555", fontSize:10 }}>{l}</div><div style={{ color:"#ccc", fontSize:12, fontWeight:600, marginTop:2 }}>{v}</div></div>
                ))}
              </div>
              {b.extras?.length>0&&<div style={{ display:"flex", gap:6, flexWrap:"wrap", marginTop:12 }}>{b.extras.map(ex=><span key={ex.id} style={{ background:"rgba(233,69,96,.1)", color:"#e94560", fontSize:11, padding:"3px 10px", borderRadius:4 }}>{ex.icon} {ex.label}</span>)}</div>}
              {b.status==="Confirmed"&&<button onClick={()=>onCancel(b.id)} style={{ marginTop:14, background:"transparent", border:"1px solid rgba(233,69,96,.4)", color:"#e94560", borderRadius:8, padding:"7px 16px", fontSize:12, fontWeight:600, cursor:"pointer" }}>Cancel Booking</button>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("home");
  const [selectedCar, setSelectedCar] = useState(null);
  const [searchDates, setSearchDates] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [successBooking, setSuccessBooking] = useState(null);

  useEffect(() => {
    (async()=>{ try{ const r=await window.storage?.get("rentals_za"); if(r?.value) setBookings(JSON.parse(r.value)); }catch{ /* empty */ } })();
    // Also inject global full-screen styles
    document.documentElement.style.cssText = "margin:0;padding:0;width:100%;height:100%;";
    document.body.style.cssText = "margin:0;padding:0;width:100%;min-height:100vh;background:#12121f;";
  }, []);

  const save = async (updated) => {
    try{ await window.storage?.set("rentals_za", JSON.stringify(updated)); }catch{ /* empty */ }
    setBookings(updated);
  };

  const handleConfirm = (b) => { save([...bookings,b]); setSelectedCar(null); setSuccessBooking(b); };
  const handleCancel  = (id) => save(bookings.map(b=>b.id===id?{...b,status:"Cancelled"}:b));

  return (
    <div style={{ width:"100vw", minHeight:"100vh", background:"#12121f", fontFamily:"'Inter','Segoe UI',system-ui,sans-serif", overflowX:"hidden", margin:0, padding:0, boxSizing:"border-box" }}>
      <Header view={view} setView={v=>{ if(v==="bookings"&&successBooking)setSuccessBooking(null); setView(v); }} confirmedCount={bookings.filter(b=>b.status==="Confirmed").length}/>
      {view==="home"&&<>
        <Hero onSearch={(p,d)=>setSearchDates({pickup:p,dropoff:d})}/>
        <div style={{ background:"#0a0a15", borderTop:"1px solid rgba(255,255,255,.05)", padding:"22px 32px", width:"100%", boxSizing:"border-box" }}>
          <div style={{ maxWidth:1600, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:16, textAlign:"center" }}>
            {[["9+","Cars Available"],["4.9★","Customer Rating"],["24/7","Support"],["100%","Secure Pay"],["🇿🇦","ZAR Pricing"]].map(([v,l])=>(
              <div key={l}><div style={{ color:"#e94560", fontWeight:800, fontSize:20 }}>{v}</div><div style={{ color:"#444", fontSize:12, marginTop:4 }}>{l}</div></div>
            ))}
          </div>
        </div>
        <Fleet onSelectCar={setSelectedCar} searchDates={searchDates}/>
      </>}
      {view==="bookings"&&<BookingsView bookings={bookings} onCancel={handleCancel}/>}
      {selectedCar&&<BookingModal car={selectedCar} searchDates={searchDates} onConfirm={handleConfirm} onClose={()=>setSelectedCar(null)}/>}
      {successBooking&&<SuccessModal booking={successBooking} onClose={()=>{ setSuccessBooking(null); setView("bookings"); }}/>}
      <footer style={{ background:"#0a0a15", borderTop:"1px solid rgba(255,255,255,.05)", padding:"24px 32px", textAlign:"center", width:"100%", boxSizing:"border-box" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:10, marginBottom:8 }}><span style={{ fontSize:20 }}>🚗</span><span style={{ color:"#e94560", fontWeight:800, fontSize:16 }}>DRIVEAWAY</span><span style={{ color:"#444", fontSize:12 }}>· South Africa</span></div>
        <p style={{ color:"#333", fontSize:12, margin:0 }}>© 2025 Driveaway Car Rentals · All prices include 15% VAT · ZAR</p>
      </footer>
    </div>
  );
}