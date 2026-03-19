/*CMD
  command: /save_channel
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.setProperty("channel_link", message, "string");
Bot.sendMessage("✅ Private Link saved: " + message);
