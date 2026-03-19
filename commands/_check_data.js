/*CMD
  command: /check_data
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var p = Bot.getProperty("price");
var u = Bot.getProperty("upi_id");

Bot.sendMessage("<b>🔍 DEBUG DATA:</b>\n\nPrice: '" + p + "'\nUPI: '" + u + "'\n\n(If there are spaces inside the ' quotes ', re-save them!)", {parse_mode:"HTML"});
