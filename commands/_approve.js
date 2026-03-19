/*CMD
  command: /approve
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /approve */
var target_id = params.trim(); // removes accidental spaces

// 1. Validate ID
if (!target_id) {
  Bot.sendMessage("❌ **Error:** No User ID found in the button.");
  return;
}

// 2. Get the Channel Link
var myLink = Bot.getProperty("channel_link");
if (!myLink) {
  Bot.sendMessage("⚠️ **Error:** Link not set! Go to /admin and set it.");
  return;
}

// --- SALES TRACKING (Optional) ---
var current_price = 49; 
try {
  Libs.ResourcesLib.anotherChatRes("total_sales", "global").add(1);
  Libs.ResourcesLib.anotherChatRes("total_revenue", "global").add(current_price);
} catch (e) { }
// ---------------------------------

// 3. Send Link to User
try {
  Api.sendMessage({
    chat_id: target_id,
    text: "🎉 **Payment Verified!**\n\nHere is your private access link:\n👉 " + myLink + "\n\n(Click to Join)",
    parse_mode: "Markdown"
  });

  // Success Message for Admin
  Bot.sendMessage("✅ **Approved!** Link sent to user `" + target_id + "`");

} catch (err) {
  Bot.sendMessage("⚠️ **Warning:** Link NOT sent.\nUser blocked the bot.\nError: " + err);
}

// 4. RUN BROADCAST (Restored)
// This will trigger the "/send_hype_offer" command for ALL users
try {
   Bot.runAll({ command: "/send_hype_offer" });
} catch (e) {
   Bot.sendMessage("❌ Broadcast Error: " + e);
}
