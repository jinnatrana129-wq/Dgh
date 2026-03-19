/*CMD
  command: *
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

// 1. THE MESSAGE TEXT
var messageText = "⚠️ <b>I didn't catch that!</b>\n\nI am an automated system designed to work with <b>Buttons Only</b>. 🤖\n\n👇 Tap here to open the Main Menu:\n👉 /start\n\n💎 Don't miss out on the premium content! Click start to reload.";

// 2. INLINE "BACK" BUTTON
var backButton = [
  [{ text: "🔙 OPEN MAIN MENU", callback_data: "/start" }]
];

// 3. SEND THE RESPONSE
Api.sendMessage({
  chat_id: chat.chatid,
  text: messageText,
  parse_mode: "html",
  reply_markup: {
    inline_keyboard: backButton
  }
});
