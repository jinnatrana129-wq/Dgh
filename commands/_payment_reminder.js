/*CMD
  command: /payment_reminder
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /payment_reminder */

Api.sendMessage({
  chat_id: user.telegramid,
  text: "👋 <b>Hey! Are you still there?</b>\n\n" +
        "I noticed you tried to get VIP Access but didn't finish.\n" +
        "If you are facing payment issues, you can contact admin.\n\n" +
        "👇 <b>Click here to pay now:</b>\n" +
        "/CLAIM_OFFER",
  parse_mode: "HTML"
});
