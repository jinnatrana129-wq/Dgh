/*CMD
  command: /set_price
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.sendMessage("<b>💰 CHANGE PRICE</b>\n\nSend the new price now (just the number).", { parse_mode: "HTML" });
Bot.run({ command: "/save_price_logic" });
