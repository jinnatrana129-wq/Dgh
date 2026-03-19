/*CMD
  command: /approve_user
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/* Command: /approve_user */

// 1. Get the Raw Button Data
// This will look like: "/approve_user 123456789"
var data_string = params; 

// 2. Extract the ID
// Since 'params' automatically removes the command name, 'data_string' IS the ID.
var target_id = String(data_string).trim();

// YOUR LINK
var link = "https://t.me/+fBvxIOp9P9s5YWI1";

// 3. Safety Check
if (!target_id || target_id == "undefined") {
  // If params failed, try reading the text (Backup Plan)
  var text = request.message.caption || request.message.text;
  var match = text.match(/From User ID: (\d+)/);
  if (match) {
    target_id = match[1];
  } else {
    Bot.sendMessage("⚠️ <b>Error:</b> Could not find Customer ID.");
    return;
  }
}

// 4. Send the Link to the CUSTOMER (target_id)
try {
  Api.sendMessage({
    chat_id: target_id,
    text: "✅ <b>Payment Verified!</b>\n\nLINK :- " + link + "\n\nHere is Your Pvt channel link 🥵",
    parse_mode: "HTML"
  });

  // 5. Update Admin Message
  var chat_id = request.message.chat.id;
  var msg_id = request.message.message_id;

  if (request.message.caption) {
    Api.editMessageCaption({
      chat_id: chat_id,
      message_id: msg_id,
      caption: "✅ <b>The product was sent to " + target_id + "</b>",
      parse_mode: "HTML",
      reply_markup: { inline_keyboard: [] }
    });
  } else {
    Api.editMessageText({
      chat_id: chat_id,
      message_id: msg_id,
      text: "✅ <b>The product was sent to " + target_id + "</b>",
      parse_mode: "HTML",
      reply_markup: { inline_keyboard: [] }
    });
  }

} catch (err) {
  Bot.sendMessage("❌ Failed: " + String(err));
}
