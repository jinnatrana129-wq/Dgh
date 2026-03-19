/*CMD
  command: /add_demo_help
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /add_demo_help */

Bot.sendMessage(
  "<b>🎥 HOW TO ADD DEMOS (Photos or Videos)</b>\n\n" +
  "1. Upload or Forward a <b>Video</b> or <b>Photo</b> to this bot.\n" +
  "2. <b>Reply</b> to that media with the command: <code>/add_demo</code>\n" +
  "3. Repeat this for as many demos as you want (No limit).\n\n" +
  "<i>Once added, users will see them as an album when they click 'WATCH DEMO'.</i>",
  { parse_mode: "HTML" }
);
