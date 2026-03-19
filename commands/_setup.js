/*CMD
  command: /setup
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /setup */
Bot.setProperty("admin_id", user.id, "string"); // Sets YOU as admin
Bot.setProperty("upi_id", "your_upi@okaxis", "string"); // Default UPI
Bot.setProperty("price", "69", "string"); // Default Price
Bot.setProperty("channel_link", "https://t.me/+YourPrivateLink", "string");
Bot.sendMessage("✅ Bot setup complete! You are now the admin.");
