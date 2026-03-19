/*CMD
  command: /clear_demos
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

/* Command: /clear_demos */

var admin_id = String(Bot.getProperty("admin_id"));
var owner_id = "5954805592"; // Your ID
var my_id = String(user.telegramid);

// Check if user is Admin OR Owner
if (my_id == owner_id || my_id == admin_id){
  
  // 1. Wipe the list clean
  Bot.setProperty("demo_videos", [], "json");
  
  // 2. Send confirmation
  Bot.sendMessage("🗑 <b>Success!</b>\nAll demo videos have been removed.\n\nYou can now use <code>/add_demo</code> to add new ones starting from 1.", {parse_mode: "html"});

} else {
  Bot.sendMessage("❌ <b>Access Denied</b>\nYou are not the admin.", {parse_mode: "html"});
}
