/*CMD
  command: /save_contact
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var admin_username = message;

// 1. Remove "@" if the user typed it (e.g. @user -> user)
if (admin_username.indexOf("@") == 0) {
  admin_username = admin_username.substring(1);
}

// 2. Create the FULL link (Start expects https://...)
var full_link = "https://t.me/" + admin_username;

// 3. Save it to the EXACT variable name used in your /start code
Bot.setProperty("contact_link", full_link, "string");

// 4. Also save to "HP" just in case other commands use that old name
Bot.setProperty("HP", full_link, "string");

Bot.sendMessage("✅ Contact Updated!\nButton will now open: " + full_link);
