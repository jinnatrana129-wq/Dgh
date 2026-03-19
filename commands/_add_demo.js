/*CMD
  command: /add_demo
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* Command: /add_demo */

var admin_id = String(Bot.getProperty("admin_id"));
var owner_id = "5954805592"; // Your ID
var my_id = String(user.telegramid);

if (my_id == admin_id || my_id == owner_id) {
  
  var msg = request.reply_to_message;
  
  // Check if reply exists and has either video or photo
  if (!msg || (!msg.video && !msg.photo)) {
    Bot.sendMessage("⚠️ <b>Wrong usage!</b>\n\nPlease send a <b>Video or Photo</b> first, then <b>reply</b> to it with <code>/add_demo</code>", {parse_mode:"html"});
    return;
  }

  var file_id;
  var media_type;

  // Determine if it is video or photo
  if (msg.video) {
      media_type = "video";
      file_id = msg.video.file_id;
  } else if (msg.photo) {
      media_type = "photo";
      // Telegram sends photos in different sizes, we take the last one (highest quality)
      file_id = msg.photo[msg.photo.length - 1].file_id;
  }

  // Get existing list
  var list = Bot.getProperty("demo_videos");
  if (!list) list = [];

  // Add new media with its specific type
  list.push({ type: media_type, media: file_id });

  // Save back to storage
  Bot.setProperty("demo_videos", list, "json");

  Bot.sendMessage("✅ <b>Media added to Demos!</b>\nTotal demos: " + list.length, {parse_mode:"html"});

} else {
  Bot.sendMessage("❌ Access Denied");
}
