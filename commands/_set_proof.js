/*CMD
  command: /set_proof
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /set_proof */
Bot.sendMessage("<b>🧾 SET PROOFS CHANNEL</b>\n\nSend the new link for your Proofs Channel now:", { parse_mode: "HTML" });
Bot.run({ command: "/save_proof" });
