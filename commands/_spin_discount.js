/*CMD
  command: /spin_discount
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /spin_discount */

// 1. DELETE THE OLD QR CODE (Scanner Disappears)
try {
  Api.deleteMessage({
    chat_id: chat.chatid,
    message_id: request.message.message_id
  });
} catch (e) {}

// 2. CHECK IF ALREADY SPUN
if (User.getProperty("discount_active")) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "⚠️ You already used your spin!",
    show_alert: true
  });
  
  // Re-generate the invoice (with existing discount) to bring it back
  Bot.run({ command: "get_premium" });
  return;
}

// 3. CALCULATE DISCOUNT (10% - 30%)
var discount = Math.floor(Math.random() * (30 - 10 + 1)) + 10;

// 4. SAVE DATA
User.setProperty("discount_amount", discount, "integer");
User.setProperty("discount_time", Date.now(), "integer");
User.setProperty("discount_active", true, "boolean");

// 5. SHOW SUCCESS ALERT
Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "🎰 JACKPOT! \n\n🎉 You won " + discount + "% OFF!\n\n👇 Generating new discounted invoice...",
  show_alert: true
});

// 6. GENERATE NEW QR (Runs the payment command immediately)
Bot.run({ command: "get_premium" });
