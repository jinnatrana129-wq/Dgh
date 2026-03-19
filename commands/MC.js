/*CMD
  command: MC
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

// Only you can use this command
if (user.telegramid == "8202412443") { 
  Bot.setProperty("MC", message, "string");
  Bot.sendMessage("✅ SASUKE CHUT link updated to: " + message);
} else {
  Bot.sendMessage("❌ You are not authorized.");
}
