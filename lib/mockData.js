// Mock data for CargoFlow AI — local only, no network calls.

export const company = {
  name: "CargoFlow AI",
  tagline: "Autonomous cargo operations",
  admin: {
    name: "Adaeze Nwosu",
    role: "Operations Director",
    initials: "AN",
    email: "adaeze.nwosu@cargoflow.ai",
  },
};

export const kpis = [
  {
    id: "active-shipments",
    label: "Active shipments",
    value: 482,
    delta: "+8.2%",
    trend: "up",
    sub: "vs last week",
  },
  {
    id: "on-time",
    label: "On-time delivery",
    value: "97.4%",
    delta: "+1.1%",
    trend: "up",
    sub: "rolling 30 days",
  },
  {
    id: "fleet-utilization",
    label: "Fleet utilization",
    value: "84%",
    delta: "-2.3%",
    trend: "down",
    sub: "vs last week",
  },
  {
    id: "avg-transit",
    label: "Avg. transit time",
    value: "2.6 days",
    delta: "-0.4 days",
    trend: "up",
    sub: "domestic + cross-border",
  },
];

export const shipmentVolume = [
  { month: "Feb", volume: 3120, delivered: 2980 },
  { month: "Mar", volume: 3480, delivered: 3350 },
  { month: "Apr", volume: 3290, delivered: 3120 },
  { month: "May", volume: 3860, delivered: 3700 },
  { month: "Jun", volume: 4210, delivered: 4050 },
  { month: "Jul", volume: 4570, delivered: 4460 },
  { month: "Aug", volume: 4830, delivered: 4695 },
];

export const routePerformance = [
  { route: "Lagos → Abuja", volume: 1240, onTime: 98 },
  { route: "Lagos → Accra", volume: 860, onTime: 94 },
  { route: "Lagos → Port Harcourt", volume: 940, onTime: 96 },
  { route: "Lagos → Kano", volume: 610, onTime: 91 },
  { route: "Lagos → Douala", volume: 430, onTime: 89 },
];

export const fleetSplit = [
  { name: "Vans", value: 42, color: "#0FA968" },
  { name: "Trucks", value: 31, color: "#0B1E42" },
  { name: "Bikes", value: 18, color: "#63DCA8" },
  { name: "Trailers", value: 9, color: "#8B9ECF" },
];

export const statusStyles = {
  "In Transit": { bg: "bg-navy-50", text: "text-navy-700", dot: "bg-navy-500" },
  "Delivered": { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
  "Pending Pickup": { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500" },
  "Delayed": { bg: "bg-rose-50", text: "text-rose-700", dot: "bg-rose-500" },
  "Customs Hold": { bg: "bg-purple-50", text: "text-purple-700", dot: "bg-purple-500" },
  "Cancelled": { bg: "bg-slate-100", text: "text-slate-600", dot: "bg-slate-400" },
  "Failed Delivery": { bg: "bg-rose-50", text: "text-rose-700", dot: "bg-rose-500" },
};

export const orders = [
  { id: "CFA-10482", customer: "Zenith Textiles Ltd", origin: "Lagos", destination: "Abuja", status: "In Transit", weight: "1,240 kg", eta: "Today, 6:40 PM", driver: "Emeka Obi", value: "₦2,140,000", priority: "Standard" },
  { id: "CFA-10481", customer: "Blue Ocean Foods", origin: "Lagos", destination: "Port Harcourt", status: "Delivered", weight: "860 kg", eta: "Delivered 9:12 AM", driver: "Chidinma Eze", value: "₦1,320,000", priority: "Express" },
  { id: "CFA-10480", customer: "Nordic Furniture Co.", origin: "Lagos", destination: "Accra", status: "Customs Hold", weight: "3,400 kg", eta: "Pending clearance", driver: "Yusuf Bello", value: "₦6,720,000", priority: "Freight" },
  { id: "CFA-10479", customer: "Fresh Harvest Market", origin: "Ibadan", destination: "Lagos", status: "Pending Pickup", weight: "540 kg", eta: "Tomorrow, 8:00 AM", driver: "Unassigned", value: "₦480,000", priority: "Standard" },
  { id: "CFA-10478", customer: "Apex Pharma Ltd", origin: "Lagos", destination: "Kano", status: "Delayed", weight: "220 kg", eta: "Delayed +4h", driver: "Ibrahim Sule", value: "₦940,000", priority: "Express" },
  { id: "CFA-10477", customer: "Coastal Auto Parts", origin: "Lagos", destination: "Douala", status: "In Transit", weight: "2,100 kg", eta: "Aug 4, 2:00 PM", driver: "Tunde Bakare", value: "₦3,860,000", priority: "Freight" },
  { id: "CFA-10476", customer: "Sunrise Electronics", origin: "Abuja", destination: "Lagos", status: "Delivered", weight: "410 kg", eta: "Delivered Aug 1", driver: "Ngozi Umeh", value: "₦1,980,000", priority: "Standard" },
  { id: "CFA-10475", customer: "Golden Fields Agro", origin: "Kano", destination: "Lagos", status: "In Transit", weight: "5,600 kg", eta: "Aug 3, 11:00 AM", driver: "Musa Aliyu", value: "₦4,120,000", priority: "Freight" },
  { id: "CFA-10474", customer: "Lakeside Cosmetics", origin: "Lagos", destination: "Enugu", status: "Cancelled", weight: "180 kg", eta: "Cancelled by customer", driver: "Unassigned", value: "₦260,000", priority: "Standard" },
  { id: "CFA-10473", customer: "Metro Print & Supplies", origin: "Lagos", destination: "Ibadan", status: "Delivered", weight: "310 kg", eta: "Delivered Jul 31", driver: "Femi Alade", value: "₦390,000", priority: "Standard" },
  { id: "CFA-10472", customer: "Harborlight Shipping", origin: "Port Harcourt", destination: "Lagos", status: "In Transit", weight: "4,900 kg", eta: "Aug 3, 4:30 PM", driver: "Chukwuemeka Nnaji", value: "₦5,340,000", priority: "Freight" },
  { id: "CFA-10471", customer: "Savanna Grain Traders", origin: "Kano", destination: "Abuja", status: "Delayed", weight: "3,100 kg", eta: "Delayed +2h", driver: "Aisha Mohammed", value: "₦2,760,000", priority: "Standard" },
];

export const driverStatusStyles = {
  "On Route": { bg: "bg-navy-50", text: "text-navy-700", dot: "bg-navy-500" },
  "Available": { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
  "Off Duty": { bg: "bg-slate-100", text: "text-slate-600", dot: "bg-slate-400" },
  "On Break": { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500" },
};

export const drivers = [
  { id: "DRV-001", name: "Emeka Obi", initials: "EO", vehicle: "Truck · KJA 442 XL", route: "Lagos → Abuja", status: "On Route", rating: 4.9, deliveries: 812, phone: "+234 802 114 5567" },
  { id: "DRV-002", name: "Chidinma Eze", initials: "CE", vehicle: "Van · LSD 981 KE", route: "—", status: "Available", rating: 4.8, deliveries: 634, phone: "+234 803 227 6690" },
  { id: "DRV-003", name: "Yusuf Bello", initials: "YB", vehicle: "Trailer · ABJ 220 TR", route: "Lagos → Accra", status: "On Route", rating: 4.7, deliveries: 501, phone: "+234 806 442 1180" },
  { id: "DRV-004", name: "Ibrahim Sule", initials: "IS", vehicle: "Van · KAN 330 VL", route: "Lagos → Kano", status: "On Route", rating: 4.6, deliveries: 445, phone: "+234 813 556 0092" },
  { id: "DRV-005", name: "Tunde Bakare", initials: "TB", vehicle: "Truck · LSR 771 CX", route: "Lagos → Douala", status: "On Route", rating: 4.9, deliveries: 690, phone: "+234 807 991 3345" },
  { id: "DRV-006", name: "Ngozi Umeh", initials: "NU", vehicle: "Bike · LSB 118 BK", route: "—", status: "Off Duty", rating: 4.8, deliveries: 1204, phone: "+234 809 664 7723" },
  { id: "DRV-007", name: "Musa Aliyu", initials: "MA", vehicle: "Trailer · KAN 502 TR", route: "Kano → Lagos", status: "On Route", rating: 4.5, deliveries: 388, phone: "+234 814 220 9981" },
  { id: "DRV-008", name: "Femi Alade", initials: "FA", vehicle: "Van · IBD 664 VN", route: "—", status: "On Break", rating: 4.7, deliveries: 559, phone: "+234 802 776 4410" },
  { id: "DRV-009", name: "Chukwuemeka Nnaji", initials: "CN", vehicle: "Truck · PHC 340 TK", route: "Port Harcourt → Lagos", status: "On Route", rating: 4.9, deliveries: 723, phone: "+234 816 330 5528" },
  { id: "DRV-010", name: "Aisha Mohammed", initials: "AM", vehicle: "Van · KAN 118 VL", route: "Kano → Abuja", status: "On Route", rating: 4.6, deliveries: 402, phone: "+234 803 991 2260" },
];

export const customers = [
  { id: "CUS-001", name: "Zenith Textiles Ltd", contact: "Ifeoma Chukwu", type: "Enterprise", shipments: 128, lifetimeValue: "₦48,200,000", lastOrder: "Today", tier: "Platinum" },
  { id: "CUS-002", name: "Blue Ocean Foods", contact: "Segun Adeyemi", type: "Enterprise", shipments: 94, lifetimeValue: "₦31,600,000", lastOrder: "Today", tier: "Gold" },
  { id: "CUS-003", name: "Nordic Furniture Co.", contact: "Anders Lindqvist", type: "Freight Partner", shipments: 61, lifetimeValue: "₦58,900,000", lastOrder: "Yesterday", tier: "Platinum" },
  { id: "CUS-004", name: "Fresh Harvest Market", contact: "Bimpe Alalade", type: "SMB", shipments: 37, lifetimeValue: "₦6,240,000", lastOrder: "Yesterday", tier: "Silver" },
  { id: "CUS-005", name: "Apex Pharma Ltd", contact: "Dr. Chinedu Okafor", type: "Enterprise", shipments: 156, lifetimeValue: "₦72,300,000", lastOrder: "2 days ago", tier: "Platinum" },
  { id: "CUS-006", name: "Coastal Auto Parts", contact: "Grace Etim", type: "Freight Partner", shipments: 48, lifetimeValue: "₦29,800,000", lastOrder: "2 days ago", tier: "Gold" },
  { id: "CUS-007", name: "Sunrise Electronics", contact: "Tobi Ogunleye", type: "SMB", shipments: 29, lifetimeValue: "₦8,950,000", lastOrder: "3 days ago", tier: "Silver" },
  { id: "CUS-008", name: "Golden Fields Agro", contact: "Hauwa Bala", type: "Enterprise", shipments: 203, lifetimeValue: "₦91,400,000", lastOrder: "3 days ago", tier: "Platinum" },
  { id: "CUS-009", name: "Lakeside Cosmetics", contact: "Amaka Nwankwo", type: "SMB", shipments: 14, lifetimeValue: "₦2,110,000", lastOrder: "5 days ago", tier: "Silver" },
  { id: "CUS-010", name: "Metro Print & Supplies", contact: "Wale Ogundipe", type: "SMB", shipments: 22, lifetimeValue: "₦3,480,000", lastOrder: "1 week ago", tier: "Silver" },
];

export const trackedShipment = {
  id: "CFA-10482",
  customer: "Zenith Textiles Ltd",
  status: "In Transit",
  origin: "Lagos, Nigeria",
  destination: "Abuja, Nigeria",
  driver: "Emeka Obi",
  vehicle: "Truck · KJA 442 XL",
  eta: "Today, 6:40 PM",
  progress: 64,
  weight: "1,240 kg",
  distanceCovered: "492 km",
  distanceRemaining: "276 km",
  timeline: [
    { label: "Order confirmed", time: "Aug 1, 8:02 AM", done: true },
    { label: "Picked up — Lagos warehouse", time: "Aug 1, 10:30 AM", done: true },
    { label: "Departed Lagos distribution hub", time: "Aug 1, 11:15 AM", done: true },
    { label: "Checkpoint — Ibadan", time: "Aug 1, 1:50 PM", done: true },
    { label: "Checkpoint — Ilorin", time: "Aug 1, 5:20 PM", done: true },
    { label: "En route to Abuja hub", time: "In progress", done: false, active: true },
    { label: "Out for delivery", time: "Pending", done: false },
    { label: "Delivered", time: "Pending", done: false },
  ],
};

export const recentActivity = [
  { id: 1, text: "AI rerouted CFA-10478 around a Kano corridor closure", time: "3 min ago", type: "ai" },
  { id: 2, text: "Driver Chidinma Eze marked CFA-10481 as delivered", time: "18 min ago", type: "success" },
  { id: 3, text: "Customs hold flagged on CFA-10480 — documentation requested", time: "42 min ago", type: "warning" },
  { id: 4, text: "New freight order from Golden Fields Agro (5,600 kg)", time: "1 hr ago", type: "info" },
  { id: 5, text: "AI predicted a 2h delay risk on Lagos → Kano corridor", time: "1 hr ago", type: "ai" },
  { id: 6, text: "Driver Musa Aliyu started route Kano → Lagos", time: "2 hr ago", type: "info" },
];

export const aiInsights = [
  {
    id: 1,
    title: "Reroute suggestion",
    body: "Traffic congestion detected on the Lagos–Kano corridor. Rerouting 3 active shipments could save an estimated 47 minutes per trip.",
    action: "Review routes",
  },
  {
    id: 2,
    title: "Demand forecast",
    body: "Shipment volume on the Lagos–Accra lane is projected to rise 18% next week. Consider pre-positioning 2 additional vans.",
    action: "View forecast",
  },
  {
    id: 3,
    title: "Customs risk",
    body: "CFA-10480 has a 72% likelihood of extended customs review based on similar past shipments. Documentation pack recommended.",
    action: "Prepare docs",
  },
];

export const notificationPrefs = [
  { id: "delivery-updates", label: "Delivery status updates", description: "Get notified when a shipment changes status.", enabled: true },
  { id: "delay-alerts", label: "Delay & risk alerts", description: "AI-predicted delays and route disruptions.", enabled: true },
  { id: "customs-holds", label: "Customs holds", description: "Alerts when a shipment is held at customs.", enabled: true },
  { id: "driver-checkins", label: "Driver check-ins", description: "Route start, checkpoint, and completion events.", enabled: false },
  { id: "weekly-digest", label: "Weekly performance digest", description: "A summary of fleet and delivery performance.", enabled: true },
];

export const executiveStats = [
  { id: "today-orders", label: "Today's Orders", value: 96, delta: "+12.4%", trend: "up", sub: "vs. yesterday" },
  { id: "pending-pickup", label: "Pending Pickup", value: 18, delta: "-4 orders", trend: "up", sub: "since 8:00 AM" },
  { id: "in-transit", label: "In Transit", value: 214, delta: "+6.1%", trend: "up", sub: "across all routes" },
  { id: "delivered-today", label: "Delivered Today", value: 71, delta: "+9 orders", trend: "up", sub: "vs. yesterday" },
  { id: "revenue-today", label: "Revenue Today", value: "₦18.4M", delta: "+14.2%", trend: "up", sub: "vs. yesterday" },
  { id: "avg-delivery-time", label: "Avg. Delivery Time", value: "2.3 hrs", delta: "-0.3 hrs", trend: "up", sub: "same-day routes" },
];

export const revenueTrend = [
  { day: "Mon", revenue: 12.8 },
  { day: "Tue", revenue: 14.1 },
  { day: "Wed", revenue: 13.4 },
  { day: "Thu", revenue: 15.9 },
  { day: "Fri", revenue: 17.2 },
  { day: "Sat", revenue: 16.1 },
  { day: "Today", revenue: 18.4 },
];

export const shipmentStatusBreakdown = [
  { name: "In Transit", value: 214, color: "#0B1E42" },
  { name: "Delivered", value: 71, color: "#0FA968" },
  { name: "Pending Pickup", value: 18, color: "#F59E0B" },
  { name: "Delayed", value: 9, color: "#E11D48" },
  { name: "Customs Hold", value: 4, color: "#7C3AED" },
];

export const driverActivityFeed = [
  { id: 1, driver: "Emeka Obi", initials: "EO", action: "Departed Lagos hub", route: "Lagos → Abuja", time: "4 min ago", status: "On Route" },
  { id: 2, driver: "Chidinma Eze", initials: "CE", action: "Delivered CFA-10481", route: "Lagos → Port Harcourt", time: "18 min ago", status: "Delivered" },
  { id: 3, driver: "Tunde Bakare", initials: "TB", action: "Checkpoint reached — Benin City", route: "Lagos → Douala", time: "31 min ago", status: "On Route" },
  { id: 4, driver: "Musa Aliyu", initials: "MA", action: "Picked up CFA-10475", route: "Kano → Lagos", time: "47 min ago", status: "On Route" },
  { id: 5, driver: "Aisha Mohammed", initials: "AM", action: "Flagged 2h delay — road closure", route: "Kano → Abuja", time: "1 hr ago", status: "Delayed" },
  { id: 6, driver: "Chukwuemeka Nnaji", initials: "CN", action: "Departed Port Harcourt hub", route: "Port Harcourt → Lagos", time: "1 hr ago", status: "On Route" },
];

export const execNotifications = [
  { id: 1, title: "Revenue milestone", body: "Today's revenue has crossed ₦18M, up 14.2% on yesterday.", time: "6 min ago", type: "success" },
  { id: 2, title: "Customs hold", body: "CFA-10480 (Nordic Furniture Co.) still awaiting clearance — 6 hours in queue.", time: "24 min ago", type: "warning" },
  { id: 3, title: "New enterprise order", body: "Golden Fields Agro booked a 5,600 kg freight shipment, Kano → Lagos.", time: "52 min ago", type: "info" },
  { id: 4, title: "Delay risk", body: "AI flagged a 68% delay risk on the Lagos–Kano corridor for the next 3 hours.", time: "1 hr ago", type: "ai" },
  { id: 5, title: "Driver milestone", body: "Ngozi Umeh passed 1,200 lifetime deliveries.", time: "2 hr ago", type: "success" },
];

export const teamMembers = [
  { id: 1, name: "Adaeze Nwosu", role: "Operations Director", email: "adaeze.nwosu@cargoflow.ai", initials: "AN", status: "Active" },
  { id: 2, name: "Kelvin Osei", role: "Fleet Manager", email: "kelvin.osei@cargoflow.ai", initials: "KO", status: "Active" },
  { id: 3, name: "Ruth Adebayo", role: "Customer Success Lead", email: "ruth.adebayo@cargoflow.ai", initials: "RA", status: "Active" },
  { id: 4, name: "Daniel Okonkwo", role: "Finance Analyst", email: "daniel.okonkwo@cargoflow.ai", initials: "DO", status: "Invited" },
];

// AI conversation inbox — WhatsApp Business style customer intake

export const conversationStatusStyles = {
  "AI Handling": { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
  "Needs Review": { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500" },
  "Completed": { bg: "bg-navy-50", text: "text-navy-700", dot: "bg-navy-500" },
  "New": { bg: "bg-purple-50", text: "text-purple-700", dot: "bg-purple-500" },
};

export const conversations = [
  {
    id: "conv-1",
    name: "Uche Eze",
    phone: "+234 803 456 7821",
    initials: "UE",
    lastMessage: "Yes, that works. Thank you!",
    time: "10:47 AM",
    unread: 0,
    status: "AI Handling",
    active: true,
  },
  {
    id: "conv-2",
    name: "Blessing Adigwe",
    phone: "+234 810 223 9981",
    initials: "BA",
    lastMessage: "Can I get a discount for 3 more shipments this month?",
    time: "9:58 AM",
    unread: 2,
    status: "Needs Review",
    active: false,
  },
  {
    id: "conv-3",
    name: "Tobenna Okwuosa",
    phone: "+234 706 118 4420",
    initials: "TO",
    lastMessage: "Order confirmed — ref CFA-10491. Thank you!",
    time: "9:20 AM",
    unread: 0,
    status: "Completed",
    active: false,
  },
  {
    id: "conv-4",
    name: "Grace Etukudo",
    phone: "+234 814 902 3357",
    initials: "GE",
    lastMessage: "Hi, do you deliver to Uyo?",
    time: "8:52 AM",
    unread: 1,
    status: "New",
    active: false,
  },
  {
    id: "conv-5",
    name: "Femi Balogun",
    phone: "+234 802 771 6603",
    initials: "FB",
    lastMessage: "Perfect, see you tomorrow then.",
    time: "Yesterday",
    unread: 0,
    status: "Completed",
    active: false,
  },
  {
    id: "conv-6",
    name: "Ijeoma Nwachukwu",
    phone: "+234 909 445 2210",
    initials: "IN",
    lastMessage: "What documents do I need for the Accra shipment?",
    time: "Yesterday",
    unread: 0,
    status: "Needs Review",
    active: false,
  },
];

// Scripted AI intake conversation for conv-1 (Uche Eze)
export const scriptedConversation = [
  { from: "customer", text: "Hi, I'd like to send 8 cartons from Lagos to Abuja.", time: "10:41 AM" },
  { from: "ai", text: "Hello! Thanks for reaching out to CargoFlow 👋 I'd be happy to arrange that shipment for you. Could you share the pickup address in Lagos?", time: "10:41 AM" },
  { from: "customer", text: "22 Adeniyi Jones Avenue, Ikeja, Lagos", time: "10:42 AM" },
  { from: "ai", text: "Got it, thank you. And what's the delivery address in Abuja?", time: "10:42 AM" },
  { from: "customer", text: "15 Gwarinpa Estate, Abuja", time: "10:43 AM" },
  { from: "ai", text: "Perfect. Who should we contact for the delivery — could you give us the receiver's full name?", time: "10:43 AM" },
  { from: "customer", text: "Chidinma Okafor", time: "10:44 AM" },
  { from: "ai", text: "Thanks. And Chidinma's phone number, so our driver can reach her on delivery?", time: "10:44 AM" },
  { from: "customer", text: "0803 456 7821", time: "10:44 AM" },
  { from: "ai", text: "Noted. What type of cargo are we moving, just so we handle it correctly?", time: "10:45 AM" },
  { from: "customer", text: "Fashion items — bags and shoes", time: "10:45 AM" },
  { from: "ai", text: "Understood. Do you know the approximate total weight of the 8 cartons?", time: "10:45 AM" },
  { from: "customer", text: "Roughly 120kg altogether", time: "10:46 AM" },
  { from: "ai", text: "Great, that's helpful. Last thing — when would you like us to pick up? We can do same-day or schedule ahead.", time: "10:46 AM" },
  { from: "customer", text: "Tomorrow morning if possible", time: "10:46 AM" },
  {
    from: "ai",
    text: "All set! Here's a quick summary:\n\n📦 8 cartons · ~120kg · Fashion items\n📍 Ikeja, Lagos → Gwarinpa, Abuja\n👤 Chidinma Okafor · 0803 456 7821\n🗓️ Pickup: Tomorrow, morning\n\nEstimated cost: ₦42,000 (freight, incl. insurance). I'll assign a driver and send a confirmation with the pickup window shortly. Does that work for you?",
    time: "10:47 AM",
  },
  { from: "customer", text: "Yes, that works. Thank you!", time: "10:47 AM" },
  { from: "ai", text: "Wonderful 🙌 You're all booked — order ref CFA-10493. Our driver will call before arrival. Have a great day, and thanks for choosing CargoFlow!", time: "10:47 AM" },
];

export const otherThreads = {
  "conv-2": [
    { from: "customer", text: "Hi, I ship with you guys every week from Lagos to Port Harcourt.", time: "9:40 AM" },
    { from: "ai", text: "Hello Blessing! Great to hear from you again 😊 How can I help today?", time: "9:41 AM" },
    { from: "customer", text: "Can I get a discount for 3 more shipments this month?", time: "9:58 AM" },
  ],
  "conv-3": [
    { from: "customer", text: "I need to send machine parts to Kano, 200kg.", time: "8:55 AM" },
    { from: "ai", text: "Sure thing — I've got your pickup and delivery details from our last chat. Confirming pickup for today at 2 PM?", time: "9:05 AM" },
    { from: "customer", text: "Yes please, that works.", time: "9:12 AM" },
    { from: "ai", text: "Order confirmed — ref CFA-10491. Thank you!", time: "9:20 AM" },
  ],
  "conv-4": [
    { from: "customer", text: "Hi, do you deliver to Uyo?", time: "8:52 AM" },
  ],
  "conv-5": [
    { from: "customer", text: "Can your driver come by 9 AM tomorrow instead of the afternoon?", time: "Yesterday, 4:10 PM" },
    { from: "ai", text: "Yes, we can move it to 9 AM. I've updated the pickup window.", time: "Yesterday, 4:12 PM" },
    { from: "customer", text: "Perfect, see you tomorrow then.", time: "Yesterday, 4:13 PM" },
  ],
  "conv-6": [
    { from: "customer", text: "What documents do I need for the Accra shipment?", time: "Yesterday, 11:30 AM" },
    { from: "ai", text: "For cross-border shipments to Accra, you'll need a commercial invoice, packing list, and a valid ID. I can send templates if that helps.", time: "Yesterday, 11:34 AM" },
  ],
};

// Public shipment tracking lookup — standalone from the ops dashboard

export const trackingStages = ["Order Confirmed", "Picked Up", "In Transit", "Out for Delivery", "Delivered"];

export const trackableShipments = [
  {
    id: "CFA-10482",
    customer: "Zenith Textiles Ltd",
    status: "In Transit",
    service: "Freight · Standard",
    origin: "Lagos, Nigeria",
    destination: "Abuja, Nigeria",
    currentLocation: "Ilorin, Kwara State — highway checkpoint",
    driver: "Emeka Obi",
    driverPhone: "+234 802 114 5567",
    vehicle: "Truck · KJA 442 XL",
    eta: "Today, 6:40 PM",
    progress: 64,
    weight: "1,240 kg",
    distanceCovered: "492 km",
    distanceRemaining: "276 km",
    currentStageIndex: 2,
    alert: null,
    timeline: [
      { label: "Order confirmed", time: "Aug 1, 8:02 AM", done: true },
      { label: "Picked up — Lagos warehouse", time: "Aug 1, 10:30 AM", done: true },
      { label: "Departed Lagos distribution hub", time: "Aug 1, 11:15 AM", done: true },
      { label: "Checkpoint — Ibadan", time: "Aug 1, 1:50 PM", done: true },
      { label: "Checkpoint — Ilorin", time: "Aug 1, 5:20 PM", done: true },
      { label: "En route to Abuja hub", time: "In progress", done: false, active: true },
      { label: "Out for delivery", time: "Pending", done: false },
      { label: "Delivered", time: "Pending", done: false },
    ],
  },
  {
    id: "CFA-10480",
    customer: "Nordic Furniture Co.",
    status: "Customs Hold",
    service: "Freight · Cross-border",
    origin: "Lagos, Nigeria",
    destination: "Accra, Ghana",
    currentLocation: "Seme Border customs facility",
    driver: "Yusuf Bello",
    driverPhone: "+234 806 442 1180",
    vehicle: "Trailer · ABJ 220 TR",
    eta: "Pending customs clearance",
    progress: 45,
    weight: "3,400 kg",
    distanceCovered: "318 km",
    distanceRemaining: "387 km",
    currentStageIndex: 2,
    alert: "Awaiting commercial invoice and packing list — documentation requested from shipper.",
    timeline: [
      { label: "Order confirmed", time: "Jul 31, 9:14 AM", done: true },
      { label: "Picked up — Lagos warehouse", time: "Jul 31, 11:40 AM", done: true },
      { label: "Departed Lagos distribution hub", time: "Jul 31, 12:20 PM", done: true },
      { label: "Checkpoint — Badagry", time: "Jul 31, 2:05 PM", done: true },
      { label: "Arrived Seme Border", time: "Jul 31, 3:30 PM", done: true },
      { label: "Held for customs clearance", time: "In progress", done: false, active: true },
      { label: "Cleared customs", time: "Pending", done: false },
      { label: "Delivered", time: "Pending", done: false },
    ],
  },
  {
    id: "CFA-10473",
    customer: "Metro Print & Supplies",
    status: "Delivered",
    service: "Standard",
    origin: "Lagos, Nigeria",
    destination: "Ibadan, Nigeria",
    currentLocation: "Ibadan, Oyo State — delivered to receiver",
    driver: "Femi Alade",
    driverPhone: "+234 802 776 4410",
    vehicle: "Van · IBD 664 VN",
    eta: "Delivered Jul 31, 2:14 PM",
    progress: 100,
    weight: "310 kg",
    distanceCovered: "128 km",
    distanceRemaining: "0 km",
    currentStageIndex: 4,
    alert: null,
    timeline: [
      { label: "Order confirmed", time: "Jul 31, 7:50 AM", done: true },
      { label: "Picked up — Lagos warehouse", time: "Jul 31, 9:10 AM", done: true },
      { label: "Departed Lagos distribution hub", time: "Jul 31, 9:45 AM", done: true },
      { label: "Checkpoint — Ibadan", time: "Jul 31, 12:30 PM", done: true },
      { label: "Out for delivery", time: "Jul 31, 1:20 PM", done: true },
      { label: "Delivered — signed by receiver", time: "Jul 31, 2:14 PM", done: true },
    ],
  },
  {
    id: "CFA-10478",
    customer: "Apex Pharma Ltd",
    status: "Delayed",
    service: "Express",
    origin: "Lagos, Nigeria",
    destination: "Kano, Nigeria",
    currentLocation: "Kaduna, Kaduna State",
    driver: "Ibrahim Sule",
    driverPhone: "+234 813 556 0092",
    vehicle: "Van · KAN 330 VL",
    eta: "Delayed — new ETA tomorrow, 9:00 AM",
    progress: 58,
    weight: "220 kg",
    distanceCovered: "610 km",
    distanceRemaining: "238 km",
    currentStageIndex: 2,
    alert: "Road closure near Kaduna — driver has been automatically rerouted, adding roughly 3 hours.",
    timeline: [
      { label: "Order confirmed", time: "Aug 1, 6:40 AM", done: true },
      { label: "Picked up — Lagos warehouse", time: "Aug 1, 8:15 AM", done: true },
      { label: "Departed Lagos distribution hub", time: "Aug 1, 8:50 AM", done: true },
      { label: "Checkpoint — Kaduna", time: "Aug 1, 4:10 PM", done: true },
      { label: "Delay flagged — road closure, rerouting", time: "Aug 1, 4:45 PM", done: false, active: true },
      { label: "En route to Kano hub", time: "Pending", done: false },
      { label: "Out for delivery", time: "Pending", done: false },
      { label: "Delivered", time: "Pending", done: false },
    ],
  },
];
