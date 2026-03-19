/*CMD
  command: /CLAIM_OFFER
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

/* Command: /CLAIM_OFFER */

var discount_price = "39"; 
var upi = Bot.getProperty("upi_id") || "your-upi@okaxis";

// 1. Generate QR Link
var pay_link = "upi://pay?pa=" + upi + "&pn=DiscountAccess&am=" + discount_price + "&cu=INR";
var qr_url = "https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=" + encodeURIComponent(pay_link);

// 2. Prepare Message
var msg = "<b>🛑 WAIT! DON'T GO YET!</b>\n\n" +
          "Is the price too high? 😟\n" +
          "💎 <b>Original Price:</b> <s>₹69</s>\n" +
          "🎁 <b>Your Offer Price:</b> ₹" + discount_price + " ONLY!\n\n" +
          "⚠️ <i>This offer disappears soon.</i>";

// 3. Define Buttons
var buttons = [
  [{ text: "✅ I PAID ₹" + discount_price, callback_data: "/onScreenshot" }],
  [{ text: "❌ No thanks", callback_data: "/final_cancel" }]
];

// 4. INTELLIGENT SENDER
// If 'request.message' exists, it means a button was clicked -> EDIT.
// If it is undefined, it means you typed the command -> SEND NEW.
if (request && request.message) {
  Api.editMessageMedia({
    message_id: request.message.message_id,
    chat_id: chat.chatid,
    media: JSON.stringify({
      type: "photo",
      media: qr_url,
      caption: msg,
      parse_mode: "HTML"
    }),
    reply_markup: JSON.stringify({ inline_keyboard: buttons })
  });
} else {
  Api.sendPhoto({
    chat_id: chat.chatid,
    photo: qr_url,
    caption: msg,
    parse_mode: "HTML",
    reply_markup: JSON.stringify({ inline_keyboard: buttons })
  });
}
