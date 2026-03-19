/*CMD
  command: onBroadcast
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

// REPLACE ALL CODE IN "onBroadcast" WITH THIS:

var my_id = 5954805592; // Your specific ID

if (user.telegramid == my_id) {
  
  // Get the list of users. If empty, use an empty list.
  var users = Bot.getProperty("userList", []); 
  
  if (users.length == 0) {
    Bot.sendMessage("⚠️ No users found in database. Make sure you are saving users in your /start command!");
    return; // Stop here if no users
  }

  Bot.sendMessage("🚀 *Broadcast Started... Sending to " + users.length + " users.*");

  for (var i in users) {
    // If you sent a photo
    if (request.photo && request.photo.length > 0) {
      Api.sendPhoto({
        chat_id: users[i],
        photo: request.photo[0].file_id,
        caption: request.caption ? request.caption : ""
      });
    } 
    // If you sent text
    else {
      Api.sendMessage({
        chat_id: users[i],
        text: message
      });
    }
  }

  Bot.sendMessage("✅ *Broadcast Sent Successfully!*");

} else {
  Bot.sendMessage("❌ Access Denied.");
}
