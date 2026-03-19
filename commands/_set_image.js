/*CMD
  command: /set_image
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.sendMessage("<b>📷 SET WELCOME IMAGE</b>\n\nSend the direct URL (link) of the image:", { parse_mode: "HTML" });
Bot.run({ command: "/save_image" });
