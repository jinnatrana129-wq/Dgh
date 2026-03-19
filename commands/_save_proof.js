/*CMD
  command: /save_proof
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /save_proof */
Bot.setProperty("proof_link", message, "string");
Bot.sendMessage("✅ Proofs link updated successfully!");
