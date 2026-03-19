/*CMD
  command: /free_preview
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /free_preview */

// 1. Answer the click (Stops the loading circle)
Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "Loading Preview...",
  show_alert: false
});

// 2. Get Saved File & Defaults
var preview_id = Bot.getProperty("preview_file_id");
var type = Bot.getProperty("preview_type");
// Use the Start Image as the backup because we know it works
var backup_img = Bot.getProperty("start_image") || "https://i.imgur.com/BypKPLg.jpg";

var caption_text = "👁 <b>SNEAK PEEK UNLOCKED!</b>\n\n" +
                   "⏳ <i>This message will self-destruct in 10 seconds...</i>\n" +
                   "🔞 <b>Watch quickly!</b>";

// 3. ATTEMPT TO SEND
try {
  // Check if Admin actually set a file
  if (!preview_id) { throw new Error("No file set"); }

  if (type == "video") {
    // Try sending VIDEO
    Api.sendVideo({
      chat_id: chat.chatid,
      video: preview_id,
      caption: caption_text,
      parse_mode: "html",
      on_result: "/schedule_delete" // Triggers timer if successful
    });
  } else {
    // Try sending PHOTO
    Api.sendPhoto({
      chat_id: chat.chatid,
      photo: preview_id,
      caption: caption_text,
      parse_mode: "html",
      on_result: "/schedule_delete" // Triggers timer if successful
    });
  }

} catch (e) {
  // 4. EMERGENCY FALLBACK (If custom file fails, send Backup Image)
  Api.sendPhoto({
    chat_id: chat.chatid,
    photo: backup_img,
    caption: caption_text,
    parse_mode: "html",
    on_result: "/schedule_delete"
  });
}
