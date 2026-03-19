/*CMD
  command: /do_delete
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /do_delete */

var msg_id = options.msg_id;

// 1. Delete the Preview
Api.deleteMessage({
  chat_id: chat.chatid,
  message_id: msg_id
});

// 2. Send "Time's Up" Message
Api.sendMessage({
  chat_id: chat.chatid,
  text: "🔒 <b>PREVIEW TIME OVER!</b>\n\nThat content is now locked.\n👇 <i>Unlock Premium to access the full gallery forever.</i>",
  parse_mode: "html",
  reply_markup: {
    inline_keyboard: [
      [{ text: "📂 UNLOCK PREMIUM 💎", callback_data: "get_premium" }]
    ]
  }
});
