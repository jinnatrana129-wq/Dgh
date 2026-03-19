/*CMD
  command: /set_contact
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.sendMessage("Send me the Telegram username for the admin contact (without @):");
// This tells the bot to run /save_contact when you reply
Bot.run({
  command: "/save_contact"
});
