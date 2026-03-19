/*CMD
  command: /reset_admin
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// This clears the saved ID so the bot uses the default one in your /start code
Bot.setProperty("admin_id", null);

Bot.sendMessage("✅ <b>Admin ID Reset!</b>\n\nNotifications will now go to the default: <code>5954805592</code>", {parse_mode: "html"});
