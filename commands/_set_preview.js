/*CMD
  command: /set_preview
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /set_preview */

Bot.sendMessage("👇 <b>Send the Video or Photo for the 10s Free Preview:</b>", { parse_mode: "html" });

Bot.run({
  command: "/save_preview",
  waitForAnswer: true
});
