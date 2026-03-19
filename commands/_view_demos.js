/*CMD
  command: /view_demos
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /view_demos */

var list = Bot.getProperty("demo_videos");

if (!list || list.length == 0) {
  Bot.sendMessage("⚠️ No demo videos are currently set.");
  return;
}

// Get the first video (Index 0)
var firstVideo = list[0].media;
var total = list.length;

// Create the Caption (e.g., "Demo 1/10")
var caption = "🎥 <b>Demo Video 1/" + total + "</b>";

// Create Buttons
var buttons = [
  // Row 1: Next Button (Only if there is more than 1 video)
  [ { text: "Next Video ➡️", callback_data: "/navigate_demos 1" } ],
  // Row 2: Back to Menu
  [ { text: "🏠 Back to Menu", callback_data: "/start" } ]
];

// If there is only 1 video, remove the Next button
if (total == 1) {
  buttons.shift(); 
}

Api.sendVideo({
  chat_id: chat.chatid,
  video: firstVideo,
  caption: caption,
  parse_mode: "HTML",
  reply_markup: { inline_keyboard: buttons }
});
