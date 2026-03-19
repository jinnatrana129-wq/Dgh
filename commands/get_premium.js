/*CMD
  command: get_premium
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* Command: get_premium */

// --- 1. STOP SPINNER ---
if (request && request.callback_query_id) {
  Api.answerCallbackQuery({
    callback_query_id: request.callback_query_id,
    text: "Loading...",
    show_alert: false
  });
}

// --- 2. GET SETTINGS ---
var price = Bot.getProperty("price");
var upi = Bot.getProperty("upi_id");
var proof_channel = Bot.getProperty("proof_link");

// Defaults
if (!price) { price = "199"; }
if (!upi) { upi = "your-upi@okaxis"; }
if (!proof_channel) { proof_channel = "https://t.me/"; }

// Clean text
price = String(price).trim();
upi = String(upi).trim();

// --- 3. GENERATE QR ---
var pay_link = "upi://pay?pa=" + upi + "&pn=PremiumAccess&am=" + price + "&cu=INR";
var qr_url = "https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=" + encodeURIComponent(pay_link);

// --- 4. MESSAGE (FIXED: REMOVED GAPS) ---
// This line generates a random number between 2 and 9
var spots_left = Math.floor(Math.random() * (9 - 2) + 2);

var msg = "<b>💎VIP CHANNEL ENTRY💎</b>\n" +
  "➖➖➖➖➖➖➖➖➖➖\n" +
  "💎 <b>24-HOUR FLASH SALE:</b> Only " + spots_left + " Spots Left! 🔥\n" +
  "🥵 <b>ONE-TIME PAYMENT:</b> ₹" + price + " ONLY!\n" +
  "🔒 <b>LIFETIME ENTRY</b>\n" +
  "➖➖➖➖➖➖➖➖➖➖\n" +
  "1️⃣ <b>Scan QR & Pay ₹" + price + "</b>\n" +
  "2️⃣ <b>Click 'Submit payment' button below</b>\n" +
  "✅ <b>UPI ID(Tap to copy):</b> <code>" + upi + "</code>";

// --- 5. BUTTONS ---
var buttons = [
  [{ text: "(Submit Payment Screenshot)✅", callback_data: "/onScreenshot" }],
  [{ text: "📜 CUSTOMER PROOFS", url: proof_channel }],
  [{ text: "❌ CANCEL", callback_data: "/cancel_pay" }]
];

// --- 6. SEND PHOTO ---
Api.sendPhoto({
  chat_id: user.telegramid,
  photo: qr_url,
  caption: msg,
  parse_mode: "HTML",
  reply_markup: { inline_keyboard: buttons }
});

// --- 7. SCHEDULE REMINDER (15 Mins) ---
// 900 seconds = 15 minutes
Bot.run({
  command: "/payment_reminder",
  run_after: 900, 
  label: "remind_" + user.telegramid
});
