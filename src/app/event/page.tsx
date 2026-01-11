import { redirect } from "next/navigation";

const EVENT_REDIRECT_URL =
  "https://whatsapp.com/channel/0029Vb774bf9RZAXaDAQ1U1X";

export default function EventRedirect() {
  redirect(EVENT_REDIRECT_URL);
}
