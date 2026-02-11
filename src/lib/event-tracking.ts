export const WHATSAPP_NUMBER = "966533149340";
export const WHATSAPP_MESSAGE =
  "هلا والله، أبي أبدأ تجارتي وأستفسر عن تفاصيل عرض الـ 590 ريال. هل العرض لسه متاح؟";
export const WHATSAPP_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;
export const INTERNAL_API_URL = "/api/track-click";
export const CLARITY_PROJECT_ID = "vcnvy0t3n8";
export const COUNTDOWN_DURATION_MS = 6 * 60 * 60 * 1000;
export const COUNTDOWN_STORAGE_KEY = "simsaar-event-countdown-end";

export const trackClick = async (location: string) => {
  // 1. إخبار سناب شات أن هذا "تحويل" ناجح
  if (typeof window !== "undefined" && (window as any).snaptr) {
    (window as any).snaptr("track", "SIGN_UP");
    (window as any).snaptr("track", "ADD_CART");
    (window as any).snaptr("track", "PURCHASE");
  }

  // 2. إرسال البيانات لـ Frappe
  try {
    await fetch(INTERNAL_API_URL, {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "snapchat_ad_sales",
        campaign: "conversion_campaign",
        button_location: location,
      }),
    });
  } catch (error) {
    console.error("Tracking failed", error);
  }
};
