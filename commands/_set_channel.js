/*CMD
  command: /set_channel
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.sendMessage("<b>🔗 SET PRIVATE LINK</b>\n\nSend the new Invite Link now:", { parse_mode: "HTML" });
Bot.run({ command: "/save_channel" });
