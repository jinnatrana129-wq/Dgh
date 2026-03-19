/*CMD
  command: /save_start_msg
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.setProperty("start_text", message, "string");
Bot.sendMessage("✅ Welcome text updated.");
