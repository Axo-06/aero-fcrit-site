// Team roster — carried over from the previous site.
// Portraits: drop /public/images/team/<firstname-lastname>.jpeg (800x1000, 4:5).
// Every member (leads and members) shows a portrait card; the file name must
// match the `photo` field below exactly.
// Until a file exists, an initials placeholder renders.
// "lead: true" is derived below from the role; anyone whose role is not
// "Member" is shown in the leadership grid with a portrait.

export const ROSTER = [
  { name: "Yuvraj Nalavde", role: "Garuda Captain", division: "Leadership", team: "Team Garuda", photo: "/images/team/yuvraj-nalavde.jpeg" },
  { name: "Vedang Vaishampayan", role: "Garuda Vice Captain", division: "Leadership", team: "Team Garuda", photo: "/images/team/vedang-vaishampayan.jpeg" },
  { name: "Vinay Desai", role: "Thestral Captain", division: "Leadership", team: "Team Thestral", photo: "/images/team/vinay-desai.jpeg" },
  { name: "Aditya Salgaonkar", role: "Thestral Vice Captain", division: "Leadership", team: "Team Thestral", photo: "/images/team/aditya-salgaonkar.jpeg" },
  { name: "Yash Patil", role: "Sponsorship Head · Propulsion Head", division: "Propulsion", team: "Team Garuda", photo: "/images/team/yash-patil.jpeg" },
  { name: "Shreyas Chavan", role: "Pilot · Propulsion Head · PR Head", division: "Propulsion", team: "Team Thestral", photo: "/images/team/shreyas-chavan.jpeg" },
  { name: "Rucha Manorkar", role: "Documentation Head · Avionics Head", division: "Propulsion", team: "Team Garuda", photo: "/images/team/rucha-manorkar.jpeg" },
  { name: "Siddhee Mhatre", role: "Design Head", division: "Design", team: "Team Thestral", photo: "/images/team/siddhee-mhatre.jpeg" },
  { name: "Atharva Thakur", role: "Fabrication Head", division: "Fabrication", team: "Team Garuda", photo: "/images/team/atharva-thakur.jpeg" },
  { name: "Sahil Patil", role: "Structural Head", division: "Structural", team: "Team Garuda", photo: "/images/team/sahil-patil.jpeg" },
  { name: "Sanskar Jagdish Gharal", role: "Member", division: "Avionics", team: "Team Thestral", photo: "/images/team/sanskar-jagdish-gharal.jpeg" },
  { name: "Devesh Pathak", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/devesh-pathak.jpeg" },
  { name: "Yash Surve", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/yash-surve.jpeg" },
  { name: "Dhanraj Devadiga", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/dhanraj-devadiga.jpeg" },
  { name: "Amay Shetty", role: "Member", division: "Avionics", team: "Team Thestral", photo: "/images/team/amay-shetty.jpeg" },
  { name: "Mithila Mane", role: "Member", division: "Avionics", team: "Team Thestral", photo: "/images/team/mithila-mane.jpeg" },
  { name: "Kaustubh Prabhu", role: "Member", division: "Structural", team: "Team Garuda", photo: "/images/team/kaustubh-prabhu.jpeg" },
  { name: "Varad Kurhekar", role: "Member", division: "Structural", team: "Team Garuda", photo: "/images/team/varad-kurhekar.jpeg" },
  { name: "Naman Sharma", role: "Member", division: "Fabrication", team: "Team Garuda", photo: "/images/team/naman-sharma.jpeg" },
  { name: "Vedant Harjai", role: "Member", division: "Fabrication", team: "Team Garuda", photo: "/images/team/vedant-harjai.jpeg" },
  { name: "Samuel Moses Christian", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/samuel-moses-christian.jpeg" },
  { name: "Chinmayee Ambrale", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/chinmayee-ambrale.jpeg" },
  { name: "Ved Yadav", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/ved-yadav.jpeg" },
  { name: "Dhruv Pancholi", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/dhruv-pancholi.jpeg" },
  { name: "Shreya Pillai", role: "Member", division: "Propulsion", team: "Team Garuda", photo: "/images/team/shreya-pillai.jpeg" },
  { name: "Sayee Harde", role: "Member", division: "Design", team: "Team Garuda", photo: "/images/team/sayee-harde.jpeg" },
  { name: "Sashank Upadhyay", role: "Member", division: "Fabrication", team: "Team Garuda", photo: "/images/team/sashank-upadhyay.jpeg" },
  { name: "Mahi Dhok", role: "Member", division: "Avionics", team: "Team Thestral", photo: "/images/team/mahi-dhok.jpeg" },
  { name: "Shubhra Deshpande", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/shubhra-deshpande.jpeg" },
  { name: "Samiksha Chakane", role: "Member", division: "Structural", team: "Team Garuda", photo: "/images/team/samiksha-chakane.jpeg" },
  { name: "Joal Jestin", role: "Member", division: "Avionics", team: "Team Thestral", photo: "/images/team/joal-jestin.jpeg" },
  { name: "Nikita Dhanaji Dhulugade", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/nikita-dhanaji-dhulugade.jpeg" },
  { name: "Saksham Vijay Kharat", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/saksham-vijay-kharat.jpeg" },
  { name: "Tanishka Murari", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/tanishka-murari.jpeg" },
  { name: "Aditi Sonar", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/aditi-sonar.jpeg" },
  { name: "Ananya Bavdekar", role: "Member", division: "Propulsion", team: "Team Garuda", photo: "/images/team/ananya-bavdekar.jpeg" },
];

export const isLead = (m) => m.role !== "Member";

export const LEADERSHIP = ROSTER.filter(isLead);
export const MEMBERS = ROSTER.filter((m) => !isLead(m));

export const TEAMS = ["Team Garuda", "Team Thestral"];

// Sub-teams in display order (derived from the roster)
export const DIVISION_ORDER = ["Design", "Structural", "Fabrication", "Propulsion", "Avionics"];
