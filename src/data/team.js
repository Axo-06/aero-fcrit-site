// Team roster — carried over from the previous site.
// Portraits: drop /public/images/team/<firstname-lastname>.jpeg (800x1000, 4:5).
// Every member (leads and members) shows a portrait card; the file name must
// match the `photo` field below exactly.
// Until a file exists, an initials placeholder renders.
// "lead: true" is derived below from the role; anyone whose role is not
// "Member" is shown in the leadership grid with a portrait.

export const ROSTER = [
  { name: "Yuvraj Nalavde", role: "Garuda Captain", division: "Leadership", team: "Team Garuda", photo: "/images/team/yuvraj-nalavde.jpeg", linkedin: "https://www.linkedin.com/in/yuvraj-n-778179373/" },
  { name: "Vedang Vaishampayan", role: "Garuda Vice Captain", division: "Leadership", team: "Team Garuda", photo: "/images/team/vedang-vaishampayan.jpeg", linkedin: "https://www.linkedin.com/in/vedang-vv-325563449/" },
  { name: "Vinay Desai", role: "Thestral Captain", division: "Leadership", team: "Team Thestral", photo: "/images/team/vinay-desai.jpeg", linkedin: "https://www.linkedin.com/in/vinay-desai-085906331/" },
  { name: "Aditya Salgaonkar", role: "Thestral Vice Captain", division: "Leadership", team: "Team Thestral", photo: "/images/team/aditya-salgaonkar.jpg", linkedin: "https://www.linkedin.com/in/aditya-salgaonkar-855760343/" },
  { name: "Yash Patil", role: "Sponsorship Head · Propulsion Head", division: "Propulsion", team: "Team Garuda", photo: "/images/team/yash-patil.jpeg", linkedin: "https://www.linkedin.com/in/yash-patil-b9ba08346/" },
  { name: "Shreyas Chavan", role: "Pilot · Propulsion Head · PR Head", division: "Propulsion", team: "Team Thestral", photo: "/images/team/shreyas-chavan.jpg", linkedin: "https://www.linkedin.com/in/shreyas-chavan-073748372/" },
  { name: "Rucha Manorkar", role: "Documentation Head · Avionics Head", division: "Propulsion", team: "Team Garuda", photo: "/images/team/rucha-manorkar.jpeg", linkedin: "https://www.linkedin.com/in/rucha-manorkar-8a0271378/" },
  { name: "Siddhee Mhatre", role: "Design Head", division: "Design", team: "Team Thestral", photo: "/images/team/siddhee-mhatre.jpg", linkedin: "https://www.linkedin.com/in/siddhee-mhatre-b04671359/" },
  { name: "Atharva Thakur", role: "Fabrication Head", division: "Fabrication", team: "Team Garuda", photo: "/images/team/atharva-thakur.jpeg"},
  { name: "Sahil Patil", role: "Structural Head", division: "Structural", team: "Team Garuda", photo: "/images/team/sahil-patil.jpeg" },
  { name: "Sanskar Jagdish Gharal", role: "Member", division: "Avionics", team: "Team Thestral", photo: "/images/team/sanskar-jagdish-gharal.jpeg", linkedin:"https://www.linkedin.com/in/sanskar-gharal-a0571b332/" },
  { name: "Devesh Pathak", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/devesh-pathak.jpeg", linkedin: "https://www.linkedin.com/in/devesh-pathak-26a42a357/" },
  { name: "Yash Surve", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/yash-surve.jpeg" },
  { name: "Dhanraj Devadiga", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/dhanraj-devadiga.jpg", linkedin: "https://www.linkedin.com/in/dhanraj-devadiga-05b39737a/" },
  { name: "Amay Shetty", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/amay-shetty.jpg" , linkedin : "https://www.linkedin.com/in/amay-shetty-76b462380/"},
  { name: "Mithila Mane", role: "Member", division: "Avionics", team: "Team Thestral", photo: "/images/team/mithila-mane.jpg", linkedin: "https://www.linkedin.com/in/mithila-mane-8b4643359/" },
  { name: "Kaustubh Prabhu", role: "Member", division: "Structural", team: "Team Garuda", photo: "/images/team/kaustubh-prabhu.jpeg", linkedin: "https://www.linkedin.com/in/kaustubh-prabhu-9a76a4384/" },
  { name: "Varad Kurhekar", role: "Member", division: "Structural", team: "Team Garuda", photo: "/images/team/varad-kurhekar.jpeg" },
  { name: "Naman Sharma", role: "Member", division: "Fabrication", team: "Team Garuda", photo: "/images/team/naman-sharma.jpeg" },
  { name: "Vedant Harjai", role: "Member", division: "Fabrication", team: "Team Garuda", photo: "/images/team/vedant-harjai.jpeg" },
  { name: "Samuel Moses Christian", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/samuel-moses-christian.jpeg", linkedin: "https://www.linkedin.com/in/samuel-moses-216808402/" },
  { name: "Chinmayee Ambrale", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/chinmayee-ambrale.jpg" , linkedin:"https://www.linkedin.com/in/chinmayee-ambrale-658107354/"},
  { name: "Ved Yadav", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/ved-yadav.jpeg", linkedin: "https://www.linkedin.com/in/ved-yadav-8b47093a5/" },
  { name: "Dhruv Pancholi", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/dhruv-pancholi.jpeg", linkedin: "https://www.linkedin.com/in/dhruv-pancholi-6a674b41a/" },
  { name: "Shreya Pillai", role: "Member", division: "Propulsion", team: "Team Garuda", photo: "/images/team/shreya-pillai.jpeg" },
  { name: "Sayee Harde", role: "Member", division: "Design", team: "Team Garuda", photo: "/images/team/sayee-harde.jpeg", linkedin : "https://www.linkedin.com/in/sayee-harde-80783b426/" },
  { name: "Sashank Upadhyay", role: "Member", division: "Fabrication", team: "Team Garuda", photo: "/images/team/sashank-upadhyay.jpeg", linkedin: "https://www.linkedin.com/in/sashanksushil/" },
  { name: "Mahi Dhok", role: "Member", division: "Avionics", team: "Team Thestral", photo: "/images/team/mahi-dhok.jpg", linkedin: "https://www.linkedin.com/in/mahi-dhok/" },
  { name: "Shubhra Deshpande", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/shubhra-deshpande.jpg", linkedin: "https://www.linkedin.com/in/shubhra-d-550a123a9/" },
  { name: "Samiksha Chakane", role: "Member", division: "Structural", team: "Team Garuda", photo: "/images/team/samiksha-chakane.jpeg", linkedin: "" },
  { name: "Joal Jestin", role: "Member", division: "Avionics", team: "Team Thestral", photo: "/images/team/joal-jestin.jpeg" },
  { name: "Nikita Dhanaji Dhulugade", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/nikita-dhanaji-dhulugade.jpg", linkedin: "https://www.linkedin.com/in/nikita-dhulugade-7ba1b1389/" },
  { name: "Saksham Vijay Kharat", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/saksham-vijay-kharat.jpeg", linkedin: "https://www.linkedin.com/in/saksham-kharat-752404438/" },
  { name: "Tanishka Murari", role: "Member", division: "Propulsion", team: "Team Thestral", photo: "/images/team/tanishka-murari.jpeg", linkedin:"https://www.linkedin.com/in/tanishka-murari-b88947309/" },
  { name: "Aditi Sonar", role: "Member", division: "Design", team: "Team Thestral", photo: "/images/team/aditi-sonar.jpg" },
  { name: "Ananya Bavdekar", role: "Member", division: "Propulsion", team: "Team Garuda", photo: "/images/team/ananya-bavdekar.jpeg" },
];

export const isLead = (m) => m.role !== "Member";

export const LEADERSHIP = ROSTER.filter(isLead);
export const MEMBERS = ROSTER.filter((m) => !isLead(m));

export const TEAMS = ["Team Garuda", "Team Thestral"];

// Sub-teams in display order (derived from the roster)
export const DIVISION_ORDER = ["Design", "Structural", "Fabrication", "Propulsion", "Avionics"];
