/*CMD
  command: /broadcast_menu
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.sendMessage("<b>📣 SEND BROADCAST</b>\n\nSend the message you want to send to ALL users:", { parse_mode: "HTML" });
Bot.run({ command: "/send_broadcast" });
