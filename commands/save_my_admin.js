/*CMD
  command: save_my_admin
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* Command: /set_my_admin */

// This saves your specific ID as the admin
Bot.setProperty("admin_id", "5954805592", "string");
Bot.sendMessage("✅ Admin ID set to: 5954805592");
