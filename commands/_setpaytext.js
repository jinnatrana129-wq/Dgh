/*CMD
  command: /setpaytext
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

var ADMIN_ID = 5954805592; // 🔴 PUT YOUR TELEGRAM ID

if (user.telegramid != ADMIN_ID) {
  Bot.sendMessage("❌ Admin only command");
  return;
}

var newText = message.replace("/setpaytext", "").trim();

if (!newText) {
  Bot.sendMessage(
    "Usage:\n/setpaytext PAY AND SEND SCREENSHOT TO JOIN FAST"
  );
  return;
}

Bot.setProperty("payment_text", newText, "string");

Bot.sendMessage("✅ Text updated successfully");
