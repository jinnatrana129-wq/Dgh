/*CMD
  command: /save_image
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.setProperty("start_image", message, "string");
Bot.sendMessage("✅ Image updated.");
