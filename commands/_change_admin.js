/*CMD
  command: /change_admin
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.sendMessage("⚠️ <b>WARNING</b>\n\nSend the Telegram User ID of the NEW Admin.\n(You will lose access immediately)", { parse_mode: "HTML" });
Bot.run({ command: "/save_new_admin" });
