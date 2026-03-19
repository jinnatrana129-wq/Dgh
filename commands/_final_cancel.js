/*CMD
  command: /final_cancel
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /final_cancel */

Api.deleteMessage({
  chat_id: user.telegramid,
  message_id: request.message.message_id
});

Bot.sendMessage("😔 Offer rejected. See you next time! click here to start again👉🏻(/start)👈🏻");
