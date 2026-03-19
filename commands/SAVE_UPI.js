/*CMD
  command: SAVE_UPI
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.setProperty("UPI", message, "string");
Bot.sendMessage("✅ UPI ID Saved:\n" + message);
