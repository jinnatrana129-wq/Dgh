/*CMD
  command: PVT
  help: 
  need_reply: true
  auto_retry_time: 
  folder: APPROVAL
  answer: *SEND YOUR PVT CHANNEL LINK 🖇️*
  keyboard: 
  aliases: 
  group: 
CMD*/

// 1. Ask for link if not typed yet
if (!message) {
  Bot.sendMessage("🔗 **Please send your Private Channel Link now:**");
  Bot.run({ command: "PVT", waitForAnswer: true });
  return;
}

// 2. Save it to "channel_link" so Admin Panel works
Bot.setProperty("channel_link", message, "string");

Bot.sendMessage("✅ **Link Saved!**\nNow the Approve button will send: " + message);
