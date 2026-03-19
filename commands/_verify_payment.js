/*CMD
  command: /verify_payment
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /verify_payment */

Bot.sendMessage("📸 <b>KINDLY SEND PAYMENT SCREENSHOT OR UTR</b>\n\nSend the photo now, and I will verify it instantly.", { parse_mode: "HTML" });

// This tells the bot: "The NEXT message the user sends is their proof"
Bot.run({ command: "/handle_transaction_id" });
