// Confirmation email to the person who used the contact form.
// The text is fixed on purpose: nothing the visitor typed is repeated, so the
// form can't be used to send someone else's message to a stranger.
import { overSharedLimit, turnstileEnabled } from "./protect.js";

export async function sendAutoReply(transporter, to) {
  // Only with the bot check on, and at most once a day per address
  if (!turnstileEnabled()) return;
  if (await overSharedLimit(`reply:${to.toLowerCase()}`, 1, 24 * 60 * 60)) return;
  try {
    await transporter.sendMail({
      from: `"Aero FCRIT" <${process.env.SMTP_USER}>`,
      to: { name: "", address: to },
      subject: "We got your message | Aero FCRIT",
      headers: { "Auto-Submitted": "auto-replied" },
      text:
        "Hi,\n\nThanks for contacting Aero FCRIT. Your message has reached us and someone from the team will reply within a few days.\n\n" +
        "If you didn't use our contact form, you can ignore this email.\n\nAero FCRIT\nhttps://aerofcrit.vercel.app",
    });
  } catch (err) {
    console.error("Auto-reply failed:", err); // the enquiry itself was delivered
  }
}
