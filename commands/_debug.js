/*CMD
  command: /debug
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /debug */
try {
  var stat = Libs.ResourcesLib.anotherChatRes("stat", "global");
  Bot.sendMessage("✅ Library is WORKING. Count is: " + stat.value());
} catch (err) {
  Bot.sendMessage("❌ Library is BROKEN or NOT INSTALLED.\nError: " + err);
}
