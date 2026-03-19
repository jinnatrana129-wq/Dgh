/*CMD
  command: /schedule_delete
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /schedule_delete */

// 1. Get the message ID of the photo we just sent
var msg_id = options.result.message_id;

// 2. Schedule deletion in 10 seconds
Bot.run({
  command: "/do_delete",
  run_after: 10, // Seconds
  options: { msg_id: msg_id }
});
