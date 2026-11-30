import { FaWhatsapp, FaInstagram, FaFacebookF, FaYoutube, FaXTwitter, FaLinkedinIn, FaEnvelope } from "react-icons/fa6";

/* ================= EDIT THIS SECTION ================= */
export const CONTACT = {
  phone: "919999999999",          // country code + number, no + or spaces
  whatsapp: "919999999999",       // WhatsApp number, same format
  instagram: "vighnaharta_tours", // Instagram username only
  email: "hello@example.com",
  facebook: "vighnahartatours",   // facebook.com/<name>
  youtube: "@vighnahartatours",   // youtube.com/<handle>
  x: "vighnahartatours",          // x.com/<name>
  linkedin: "vighnahartatours",   // linkedin.com/company/<name>
  address: "Nashik, Maharashtra",
};
// Add your own photo URL or imported image in `photo`. Leave "" to show the colour placeholder.
export const TRIPS = [
  { title: "Shirdi darshan group", place: "Shirdi", emoji: "🛕", photo: "", bg: "#ffe9b8,#fff6dc" },
  { title: "Ajanta caves tour", place: "Aurangabad", emoji: "🏛️", photo: "", bg: "#d9efe6,#f1faf6" },
  { title: "Goa beach holiday", place: "Goa", emoji: "🏖️", photo: "", bg: "#d6ecf7,#f0f9fd" },
  { title: "Mahabaleshwar family trip", place: "Mahabaleshwar", emoji: "⛰️", photo: "", bg: "#e4f0d2,#f6faee" },
  { title: "Wedding baraat transport", place: "Nashik", emoji: "💐", photo: "", bg: "#fde0e6,#fff2f4" },
  { title: "School picnic", place: "Igatpuri", emoji: "🎒", photo: "", bg: "#fbe6c8,#fff4e3" },
  { title: "Rajasthan royal tour", place: "Jaipur · Udaipur", emoji: "🏰", photo: "", bg: "#ffe3c4,#fff3e2" },
  { title: "Salasar Balaji darshan", place: "Rajasthan", emoji: "🙏", photo: "", bg: "#fdebc0,#fff7e0" },
  { title: "Manali snow trip", place: "Himachal", emoji: "❄️", photo: "", bg: "#dcecf7,#f3f9fd" },
  { title: "Kerala backwaters", place: "Alleppey", emoji: "🛶", photo: "", bg: "#d8efe1,#f1faf4" },
  { title: "Corporate team outing", place: "Lonavala", emoji: "🧑‍💼", photo: "", bg: "#ece6d4,#faf7ee" },
  { title: "Char Dham yatra", place: "Uttarakhand", emoji: "🕉️", photo: "", bg: "#ffe9cc,#fff6e8" },
];
export const REVIEWS = [
  { name: "Rahul Patil", trip: "Shirdi trip, 12 seater", text: "Driver was on time and very polite. The Tempo Traveller was clean and the whole family travelled comfortably." },
  { name: "Sneha Kulkarni", trip: "Goa holiday, 26 seater", text: "Booked a mini bus for our office outing. Smooth drive, fair price and no surprises at the end." },
  { name: "Amit Deshmukh", trip: "Wedding transport", text: "They managed 3 buses for our wedding guests. Every pickup happened as planned. Highly recommended." },
  { name: "Pooja Jadhav", trip: "Ashtavinayak yatra", text: "The driver knew every temple route and helped our elders at each stop. Felt safe throughout." },
  { name: "Vikas More", trip: "School picnic, 50 seater", text: "Parents were happy to follow the bus live. Teachers said the driver was careful and patient." },
  { name: "Neha Shinde", trip: "Mahabaleshwar, SUV", text: "Spotless car and a calm ghat driver. Easy booking over WhatsApp." },
  { name: "Kiran Gaikwad", trip: "Rajasthan tour, 17 seater", text: "10 days across Jaipur, Udaipur and Jodhpur. Same driver throughout, zero complaints." },
  { name: "Manisha Pawar", trip: "Salasar Balaji yatra", text: "Well planned stops and clean bus. Our group of 40 elders was very comfortable." },
  { name: "Sandeep Joshi", trip: "Airport transfer, sedan", text: "Early morning flight and the car arrived 10 minutes before time. Great service." },
  { name: "Ritu Sharma", trip: "Manali trip, Tempo Traveller", text: "Safe driving on mountain roads and very helpful with luggage and sightseeing stops." },
  { name: "Ganesh Bhosale", trip: "Corporate outing, 35 seater", text: "Punctual, professional and the coach was spotless. We will book again for next quarter." },
  { name: "Anita Thakur", trip: "Char Dham yatra", text: "A long trip handled with care. The team was always available on phone." },
];
// Review video: paste an .mp4 link or a YouTube embed link (https://www.youtube.com/embed/VIDEO_ID). Leave "" for the placeholder.
export const REVIEW_VIDEO = "";
/* ===================================================== */

export const wa = (msg = "Hello Vighnaharta Tours, I want to book a trip.") =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`;

export const FLEET = [
  ["🚗", 5, "Sedan car", "Couples and small families who want a smooth, private ride.", ["AC", "Music system", "Luggage space"]],
  ["🚙", 7, "SUV / Ertiga", "Extra legroom for family trips and airport transfers.", ["AC", "Roomy seats", "Family friendly"]],
  ["🚐", 12, "Tempo Traveller", "Push-back seats and roomy storage for small groups.", ["Push-back seats", "Charging", "Big boot"]],
  ["🚌", "17–26", "Mini bus", "Weddings, office outings and pilgrim groups.", ["AC / Non-AC", "Music system", "Luggage rack"]],
  ["🚍", 35, "Luxury coach", "Reclining seats and big windows for long routes.", ["Reclining seats", "Charging points", "Wide windows"]],
  ["🚌", 50, "Full-size bus", "School trips, events and large tour groups.", ["Large groups", "Mic system", "Safe drivers"]],
];
export const PACKAGES = [
  ["Shirdi + Shani Shingnapur", "1 day", "Darshan, temple stops and rest breaks.", "#ffeec7,#fff8e4"],
  ["Ajanta & Ellora Caves", "2 days", "Heritage caves and Aurangabad sightseeing.", "#e3f3ec,#f4fbf8"],
  ["Trimbakeshwar + Nashik", "1 day", "Jyotirlinga, Panchavati and vineyards.", "#ffe9d2,#fff6ea"],
  ["Mahabaleshwar + Panchgani", "3 days", "Hill views, strawberry farms, viewpoints.", "#e5f1f7,#f4fafd"],
  ["Goa beach holiday", "4 days", "Beaches, forts and a relaxed pace.", "#fdebd7,#fff7ee"],
  ["Ashtavinayak yatra", "2–3 days", "All eight Ganpati temples on a planned route.", "#e7f3e8,#f6fbf6"],
  ["Rajasthan royal tour", "6–8 days", "Jaipur, Pushkar, Jodhpur, Jaisalmer and Udaipur.", "#ffe3c4,#fff3e2"],
  ["Salasar Balaji + Khatu Shyam", "3 days", "Two famous Rajasthan darshans with Jaipur stay.", "#fdebc0,#fff7e0"],
  ["Ujjain Mahakal + Omkareshwar", "3 days", "Jyotirlinga yatra with Indore and Maheshwar.", "#ffe9d2,#fff6ea"],
  ["Dwarka + Somnath Gujarat", "5 days", "Dwarka, Somnath, Gir and Statue of Unity.", "#e3f3ec,#f4fbf8"],
  ["Manali + Shimla Himachal", "6 days", "Snow points, Rohtang and mall road evenings.", "#dcecf7,#f3f9fd"],
  ["Kerala backwaters", "6 days", "Munnar, Thekkady and Alleppey houseboat.", "#d8efe1,#f1faf4"],
  ["Golden Triangle", "5 days", "Delhi, Agra and Jaipur with a fixed driver.", "#fff3d6,#fffaf0"],
  ["Char Dham yatra", "10–12 days", "Yamunotri, Gangotri, Kedarnath and Badrinath.", "#ffe9cc,#fff6e8"],
  ["Vaishno Devi + Amritsar", "7 days", "Katra darshan and Golden Temple visit.", "#e5f1f7,#f4fafd"],
  ["Kashmir paradise", "7 days", "Srinagar, Gulmarg, Pahalgam and Sonamarg.", "#e7f3e8,#f6fbf6"],
  ["South India temple tour", "7 days", "Madurai, Rameswaram, Kanyakumari and Tirupati.", "#ffeec7,#fff8e4"],
  ["Custom all India trip", "Any days", "Tell us your route and we plan the vehicle and driver.", "#fdebd7,#fff7ee"],
];
export const SERVICES = [
  ["🚗", "Car rental", "Sedan, SUV and Ertiga with driver for local and outstation use."],
  ["🚌", "Bus rental", "12 to 50 seater buses for groups, daily or for many days."],
  ["✈️", "Airport and station transfers", "On-time pickup and drop for Nashik, Mumbai and Pune."],
  ["💍", "Wedding and events", "Guest transport, baraat vehicles and decorated cars."],
  ["🏢", "Corporate and staff", "Monthly staff pickup, office outings and client travel."],
  ["🎓", "School and college trips", "Safe buses with experienced drivers and trip planning."],
  ["🛕", "Pilgrimage yatra", "Group darshan trips with planned stops and rest points."],
  ["🛣️", "One-way and round trip", "Pay only for the route you need, anywhere in India."],
];
export const REGIONS = ["Maharashtra", "Rajasthan", "Gujarat", "Goa", "Madhya Pradesh", "Karnataka", "Kerala", "Tamil Nadu", "Himachal", "Uttarakhand", "Punjab", "Kashmir", "Delhi NCR", "Uttar Pradesh"];
export const VEHICLES = [
  [4, "🚗", "Sedan car", "5 seater · AC, music system"],
  [7, "🚙", "SUV / Ertiga", "7 seater · extra legroom"],
  [12, "🚐", "Tempo Traveller", "12 seater · push-back seats"],
  [17, "🚌", "Mini bus", "17 seater · weddings and outings"],
  [26, "🚌", "Mini bus", "26 seater · AC and non-AC"],
  [35, "🚍", "Luxury coach", "35 seater · reclining seats"],
  [50, "🚌", "Full-size bus", "50 seater · big groups"],
];
export const BUSES = [
  { id: "MH-15 AB 1234 · Nashik → Shirdi", d: "M70 330C150 330 170 230 260 230S380 300 450 200 540 110 570 70", stops: ["Sinnar", "Sangamner", "Shirdi"], mins: 140, gm: "Nashik/Shirdi" },
  { id: "MH-15 CD 5678 · Nashik → Pune", d: "M70 330C120 250 200 280 260 200S420 260 480 150 540 100 570 70", stops: ["Sinnar", "Narayangaon", "Pune"], mins: 260, gm: "Nashik/Pune" },
  { id: "MH-15 EF 9012 · Nashik → Ellora", d: "M70 330C170 350 190 180 280 190S400 330 470 230 550 120 570 70", stops: ["Yeola", "Vaijapur", "Ellora"], mins: 200, gm: "Nashik/Ellora+Caves" },
];


export const SOCIAL = [
  { name: "WhatsApp", url: wa(), Icon: FaWhatsapp, color: "#25d366" },
  { name: "Instagram", url: `https://instagram.com/${CONTACT.instagram}`, Icon: FaInstagram, color: "#e1306c" },
  { name: "Facebook", url: `https://facebook.com/${CONTACT.facebook}`, Icon: FaFacebookF, color: "#1877f2" },
  { name: "YouTube", url: `https://youtube.com/${CONTACT.youtube}`, Icon: FaYoutube, color: "#ff0000" },
  { name: "X", url: `https://x.com/${CONTACT.x}`, Icon: FaXTwitter, color: "#111111" },
  { name: "LinkedIn", url: `https://linkedin.com/company/${CONTACT.linkedin}`, Icon: FaLinkedinIn, color: "#0a66c2" },
  { name: "Email", url: `mailto:${CONTACT.email}`, Icon: FaEnvelope, color: "#c9840b" },
];
