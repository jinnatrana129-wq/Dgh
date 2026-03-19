/*CMD
  command: /fix_admin
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /fix_admin */
var my_id = user.telegramid;
Bot.setProperty("admin_id", my_id, "string");
Bot.sendMessage("✅ <b>ADMIN FIXED!</b>\nNotification target set to: " + my_id, {parse_mode: "html"});
