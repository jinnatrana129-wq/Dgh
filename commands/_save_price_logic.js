/*CMD
  command: /save_price_logic
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.setProperty("price", message, "string");
Bot.sendMessage("✅ Price updated to <b>₹" + message + "</b>", { parse_mode: "HTML" });
