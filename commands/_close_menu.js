/*CMD
  command: /close_menu
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /close_menu */

// 1. Delete the Demo message
Api.deleteMessage({
  chat_id: chat.chatid,
  message_id: request.message.message_id
});

// 2. Run the Start command (to show the main menu)
Bot.runCommand("/start");
