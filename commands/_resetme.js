/*CMD
  command: /resetme
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

User.setProperty("AlreadyJoined", null, "boolean");
Bot.sendMessage("✅ Memory cleared. Now click /start to test.");
