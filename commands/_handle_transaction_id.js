/*CMD
  command: /handle_transaction_id
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* Command: /handle_transaction_id */

// 1. Capture the Customer's ID immediately
var customer_id = String(user.id);
var admin_id = "5954805592"; 

// 2. Reply to Customer
Bot.sendMessage("<b>YOUR SCREENSHOT HAS BEEN SUBMITTED ✅</b>\n\nPLEASE WAIT SOME TIME ADMIN SEND YOU LINK 💎🔗", { parse_mode: "HTML" });

// 3. Create the Button (HARDCODING the Customer ID into the button)
// We use a specific format: "approve_user" + space + "CUSTOMER_ID"
var button_data = "/approve_user " + customer_id;

var buttons = [
  [ { text: "Approve ✅", callback_data: button_data } ]
];

// 4. Send to Admin
// We also put the ID in the text as a backup
var caption = "📩 <b>New Payment Receipt</b>\nFrom User ID: " + customer_id;

if (request.photo && request.photo.length > 0) {
  Api.sendPhoto({
    chat_id: admin_id,
    photo: request.photo[0].file_id,
    caption: caption,
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: buttons }
  });
} else {
  Api.sendMessage({
    chat_id: admin_id,
    text: caption + "\n\nText: " + message,
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: buttons }
  });
}
