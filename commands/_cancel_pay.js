/*CMD
  command: /cancel_pay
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

/* Command: /cancel_pay */

var discount_price = "45"; // The cheaper price for the offer
var upi = Bot.getProperty("upi_id");
if (!upi) { upi = "your-upi@okaxis"; }

// Generate the NEW Discount QR Code
var pay_link = "upi://pay?pa=" + upi + "&pn=DiscountAccess&am=" + discount_price + "&cu=INR";
var qr_url = "https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=" + encodeURIComponent(pay_link);

var msg = "<b>🛑 WAIT! DON'T GO YET!</b>\n\n" +
          "Is the price too high? 😢\n" +
          "I really want you to join, so I'll make you a <b>SECRET OFFER</b>.\n\n" +
          "💎 <b>Original Price:</b> <s>₹69</s>\n" +
          "🎁 <b>Your Offer Price:</b> ₹" + discount_price + " ONLY!\n\n" +
          "⚠️ <i>This offer disappears in 2 minutes forever.</i>";

// Edit the existing message to show the new offer
Api.editMessageMedia({
  chat_id: user.telegramid,
  message_id: request.message.message_id,
  media: { 
    type: "photo", 
    media: qr_url, 
    caption: msg, 
    parse_mode: "HTML" 
  },
  reply_markup: { inline_keyboard: [
      // The "I Have Paid" button now works for the ₹59 price too
      [{ text: "✅ I PAID ₹" + discount_price + " (Submit)", callback_data: "/onScreenshot" }],
      // This button is for people who REALLY want to leave
      [{ text: "❌ No thanks, I'm broke", callback_data: "/final_cancel" }]
  ]}
});
