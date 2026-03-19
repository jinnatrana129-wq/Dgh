/*CMD
  command: /fix_image
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /fix_image */
// This sets a valid Telegram logo as your image to stop the crash
Bot.setProperty("start_image", "https://telegram.org/img/t_logo.png", "string");
Bot.sendMessage("✅ Image fixed! The 'Web Page Content' error is gone.");
