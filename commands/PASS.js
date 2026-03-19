/*CMD
  command: PASS
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: *ENTER YOUR PASS ✅*
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.setProperty("pass", message, "string")
Bot.sendMessage("PASS HAS BEEN CHANGE : "+message)
