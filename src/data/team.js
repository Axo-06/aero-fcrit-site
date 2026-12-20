// Team roster — carried over from the previous site.
// Portraits: drop /public/images/team/<firstname-lastname>.webp (800x1000, 4:5).
// Every member (leads and members) shows a portrait card; the file name must
// match the `photo` field below exactly.
// Until a file exists, an initials placeholder renders.
// "lead: true" is derived below from the role; anyone whose role is not
// "Member" is shown in the leadership grid with a portrait.

export const ROSTER = [
  { name: "Yuvraj Nalavde", role: "Garuda Captain", division: "Leadership", team: "Team Garuda", photo: "/images/team/yuvraj-nalavde.webp" },
  { name: "Vedang Vaishampayan", role: "Garuda Vice Captain", division: "Leadership", team: "Team Garuda", photo: "/images/team/vedang-vaishampayan.webp" },
  { name: "Vinay Desai", role: "Thestral Captain", division: "Leadership", team: "Team Thestral", photo: "/images/team/vinay-desai.webp" },
  { name: "Aditya Salgaonkar", role: "Thestral Vice Captain", division: "Leadership", team: "Team Thestral", photo: "/images/team/aditya-salgaonkar.webp" },
  { name: "Yash Patil", role: "Sponsorship Head · Propulsion Head", division: "Propulsion", team: "Team Garuda", photo: "/images/team/yash-patil.webp" },
  { name: "Shreyas Chavan", role: "Pilot · Propulsion Head · PR Head", division: "Propulsion", team: "Team Thestral", photo: "/images/team/shreyas-chavan.webp" },
  { name: "Rucha Manorkar", role: "Documentation Head · Avionics Head", division: "Propulsion", team: "Team Garuda", photo: "/images/team/rucha-manorkar.webp" },
  { name: "Siddhee Mhatre", role: "Design Head", division: "Design", team: "Team Thestral", photo: "/images/team/siddhee-mhatre.webp" },
  { name: "Atharva Thakur", role: "Fabrication Head", division: "Fabrication", team: "Team Garuda", photo: "/images/team/atharva-thakur.webp" },
  { name: "Sahil Patil", role: "Structural Head", division: "Structural", team: "Team Garuda", photo: "/images/team/sahil-patil.webp" },
  { name: "Sanskar Jagdish Gharal", role: "Member", division: "Avionics", team: "Team Thestral", photo: "/images/team/sanskar-jagdish-gharal.webp" },
  { name: "Devesh Pathak", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/devesh-pathak.webp" },
  { name: "Yash Surve", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/yash-surve.webp" },
  { name: "Dhanraj Devadiga", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/dhanraj-devadiga.webp" },
  { name: "Amay Shetty", role: "Member", division: "Avionics", team: "Team Thestral", photo: "/images/team/amay-shetty.webp" },
  { name: "Mithila Mane", role: "Member", division: "Avionics", team: "Team Thestral", photo: "/images/team/mithila-mane.webp" },
  { name: "Kaustubh Prabhu", role: "Member", division: "Structural", team: "Team Garuda", photo: "/images/team/kaustubh-prabhu.webp" },
  { name: "Varad Kurhekar", role: "Member", division: "Structural", team: "Team Garuda", photo: "/images/team/varad-kurhekar.webp" },
  { name: "Naman Sharma", role: "Member", division: "Fabrication", team: "Team Garuda", photo: "/images/team/naman-sharma.webp" },
  { name: "Vedant Harjai", role: "Member", division: "Fabrication", team: "Team Garuda", photo: "/images/team/vedant-harjai.webp" },
  { name: "Samuel Moses Christian", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/samuel-moses-christian.webp" },
  { name: "Chinmayee Ambrale", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/chinmayee-ambrale.webp" },
  { name: "Ved Yadav", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/ved-yadav.webp" },
  { name: "Dhruv Pancholi", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/dhruv-pancholi.webp" },
  { name: "Shreya Pillai", role: "Member", division: "Propulsion", team: "Team Garuda", photo: "/images/team/shreya-pillai.webp" },
  { name: "Sayee Harde", role: "Member", division: "Design", team: "Team Garuda", photo: "/images/team/sayee-harde.webp" },
  { name: "Sashank Upadhyay", role: "Member", division: "Fabrication", team: "Team Garuda", photo: "/images/team/sashank-upadhyay.webp" },
  { name: "Mahi Dhok", role: "Member", division: "Avionics", team: "Team Thestral", photo: "/images/team/mahi-dhok.webp" },
  { name: "Shubhra Deshpande", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/shubhra-deshpande.webp" },
  { name: "Samiksha Chakane", role: "Member", division: "Structural", team: "Team Garuda", photo: "/images/team/samiksha-chakane.webp" },
  { name: "Joal Jestin", role: "Member", division: "Avionics", team: "Team Thestral", photo: "/images/team/joal-jestin.webp" },
  { name: "Nikita Dhanaji Dhulugade", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/nikita-dhanaji-dhulugade.webp" },
  { name: "Saksham Vijay Kharat", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/saksham-vijay-kharat.webp" },
  { name: "Tanishka Murari", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/tanishka-murari.webp" },
  { name: "Aditi Sonar", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/aditi-sonar.webp" },
  { name: "Ananya Bavdekar", role: "Member", division: "Propulsion", team: "Team Garuda", photo: "/images/team/ananya-bavdekar.webp" },
];

export const isLead = (m) => m.role !== "Member";

export const LEADERSHIP = ROSTER.filter(isLead);
export const MEMBERS = ROSTER.filter((m) => !isLead(m));

export const TEAMS = ["Team Garuda", "Team Thestral"];

// Sub-teams in display order (derived from the roster)
export const DIVISION_ORDER = ["Design", "Structural", "Fabrication", "Propulsion", "Avionics"];
