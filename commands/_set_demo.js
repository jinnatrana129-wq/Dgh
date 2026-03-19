/*CMD
  command: /set_demo
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.sendMessage("<b>📺 SET DEMO LINK</b>\n\nSend the link to your Free Demo Channel:", { parse_mode: "HTML" });
Bot.run({ command: "/save_demo" });
