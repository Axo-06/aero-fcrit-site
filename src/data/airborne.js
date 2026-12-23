// AIRBORNE 2027 promo. It appears once a QR image, brochure or link is added.
// Files go in public/events/airborne-2027/ as qr.png (or .jpg) and brochure.pdf
export const AIRBORNE_INFO = {
  show: true, // set to false when registrations close
  registerUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeNgkCSVsFTuyz0TjRGcoZEPPCM-SoCNyH_F0q5DBcdgKvJpg/viewform",
};

export const AIRBORNE_DETAILS = {
  about: "A three-day UAV workshop by Aero FCRIT and IEI. Go from the fundamentals of flight to fabricating a UAV yourself. No prior UAV experience required.",
  facts: ["28–30 January 2027", "FCRIT, Vashi", "₹1500 per team", "Teams of 2–4"],
  days: [
    ["Day 1: Fundamentals", "UAV types and applications, aerodynamics, lift, drag, thrust and weight, components and propulsion."],
    ["Day 2: Design and software", "Frame design, motors, propellers and ESCs, flight controllers, sensors, batteries and radio systems."],
    ["Day 3: Fabrication", "Frame assembly, motor mounting, electronics, wiring and system integration."],
  ],
  perks: ["Participation certificate", "UAV fabrication kit and material", "Fabrication manual", "Breakfast on days 1 and 2, lunch on day 3"],
  contacts: [["Yash Patil", "9969574992"], ["Shambhavi Thakur", "9321327658"], ["Vedang V", "9321127188"], ["Russell Pinto", "8928616167"]],
};
