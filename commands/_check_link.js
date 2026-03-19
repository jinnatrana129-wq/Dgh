/*CMD
  command: /check_link
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var link = Bot.getProperty("channel_link");
Bot.sendMessage("<b>Current Saved Link:</b>\n" + link, {parse_mode:"HTML"});
