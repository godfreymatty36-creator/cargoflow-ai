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

export const teamMembers = [
  { id: 1, name: "Adaeze Nwosu", role: "Operations Director", email: "adaeze.nwosu@cargoflow.ai", initials: "AN", status: "Active" },
  { id: 2, name: "Kelvin Osei", role: "Fleet Manager", email: "kelvin.osei@cargoflow.ai", initials: "KO", status: "Active" },
  { id: 3, name: "Ruth Adebayo", role: "Customer Success Lead", email: "ruth.adebayo@cargoflow.ai", initials: "RA", status: "Active" },
  { id: 4, name: "Daniel Okonkwo", role: "Finance Analyst", email: "daniel.okonkwo@cargoflow.ai", initials: "DO", status: "Invited" },
];
