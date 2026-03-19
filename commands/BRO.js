/*CMD
  command: BRO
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

// REPLACE ALL CODE IN "BRO" WITH THIS:

var my_id = 5954805592; // Your specific ID

if (user.telegramid == my_id) {
  // on_result makes the bot WAIT for your reply before running the next command
  Bot.sendMessage("*📝 Send your message for the broadcast now:*", {on_result: "onBroadcast"});
} else {
  Bot.sendMessage("❌ Access Denied. Your ID: " + user.telegramid);
}
