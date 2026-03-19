/*CMD
  command: /save_upi_logic
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.setProperty("upi_id", message, "string");
Bot.sendMessage("✅ UPI ID updated to <b>" + message + "</b>", { parse_mode: "HTML" });
