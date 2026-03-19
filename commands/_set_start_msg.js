/*CMD
  command: /set_start_msg
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.sendMessage("<b>💬 SET WELCOME TEXT</b>\n\nSend the new text message now:", { parse_mode: "HTML" });
Bot.run({ command: "/save_start_msg" });
