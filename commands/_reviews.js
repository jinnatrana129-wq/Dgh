/*CMD
  command: /reviews
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /reviews */

Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "🌟 VIP FEEDBACK 🌟\n\n" +
        "👤 sonu: \"Trusted bot. Fast!\" ✅\n"+
        "👤 Amit: \"Best collection.\" 🔥\n" +
        "👤 Vikram: \"Verified in 30s.\" ⚡\n\n" +        
        "👇 PAY AND GET VIP ENTRY!",
  show_alert: true
});
