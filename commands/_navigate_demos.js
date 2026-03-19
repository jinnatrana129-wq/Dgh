/*CMD
  command: /navigate_demos
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /navigate_demos */

// 1. Get the Index requested
var index = parseInt(params);
var list = Bot.getProperty("demo_videos");

// Handle empty list or invalid index
if (!list || !list[index]) {
  Bot.answerCallbackQuery({
    callback_query_id: request.callback_query.id,
    text: "No more demos!",
    show_alert: false
  });
  return;
}

var total = list.length;

// 2. Prepare the Data
var item = list[index]; // Get the whole object {type, media}
var displayIndex = index + 1;
var caption = "🎥 <b>Demo " + displayIndex + "/" + total + "</b>";

// 3. Logic for Buttons
var nextIndex = index + 1;
var buttons = [];

// "Next" Button
if (nextIndex < total) {
  buttons.push([{ text: "Next ➡", callback_data: "/navigate_demos " + nextIndex }]);
} else {
  // Replay Button if at the end
  buttons.push([{ text: "🔄 Replay from Start", callback_data: "/navigate_demos 0" }]);
}

// "Back to Menu" Button - Points to new command to delete the message
buttons.push([{ text: "🏠 Back to Menu", callback_data: "/close_menu" }]);

// 4. Edit the Message (Swap the media)
try {
  Api.editMessageMedia({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    media: {
      type: item.type,   // Uses "video" or "photo" dynamically
      media: item.media,
      caption: caption,
      parse_mode: "HTML"
    },
    reply_markup: { inline_keyboard: buttons }
  });
} catch (e) {
  // Ignore minor editing errors
}
