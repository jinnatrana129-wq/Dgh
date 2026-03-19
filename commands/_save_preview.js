/*CMD
  command: /save_preview
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /save_preview */

if (request.photo) {
  // Get the highest quality photo ID
  var file_id = request.photo[request.photo.length - 1].file_id;
  Bot.setProperty("preview_file_id", file_id, "string");
  Bot.setProperty("preview_type", "photo", "string");
  Bot.sendMessage("✅ <b>Preview Photo Set!</b>\nTest it by clicking the 10s button.", { parse_mode: "html" });

} else if (request.video) {
  // Get Video ID
  var file_id = request.video.file_id;
  Bot.setProperty("preview_file_id", file_id, "string");
  Bot.setProperty("preview_type", "video", "string");
  Bot.sendMessage("✅ <b>Preview Video Set!</b>\nTest it by clicking the 10s button.", { parse_mode: "html" });

} else {
  Bot.sendMessage("❌ <b>Error:</b> Please send a Photo or Video to set as the preview.");
}
