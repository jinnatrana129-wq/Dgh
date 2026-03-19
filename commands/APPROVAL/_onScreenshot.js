/*CMD
  command: /onScreenshot
  help: 
  need_reply: true
  auto_retry_time: 
  folder: APPROVAL
  answer: *📸 ᴋɪɴᴅʟʏ ꜱᴇɴᴅ ᴘᴀʏᴍᴇɴᴛ ꜱᴄʀᴇᴇɴꜱʜᴏᴛ ᴛᴏ ᴠᴇʀɪꜰʏ*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* Command: /onScreenshot */

// 1. YOUR SETTINGS (From Screenshot)
var admin_id = 5954805592; 

// --- PART 1: IF USER CLICKED BUTTON (ANIMATION + ASK FOR PHOTO) ---
if (!request.photo) {

  // A. Answer the click
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "Initiating Verification...",
    show_alert: false
  });

  var msg_id = request.message.message_id;
  var chat_id = chat.chatid;

  // B. Animation 1: Connecting
  Api.editMessageCaption({
    chat_id: chat_id,
    message_id: msg_id,
    caption: "🔄 *CONNECTING TO BANKING SERVER...*\nPlease wait...",
    parse_mode: "Markdown"
  });
  Bot.sleep(1500); 

  // C. Animation 2: Verifying
  Api.editMessageCaption({
    chat_id: chat_id,
    message_id: msg_id,
    caption: "🔎 *CHECKING TRANSACTION ID...*\nValidating connection...",
    parse_mode: "Markdown"
  });
  Bot.sleep(1500);

  // D. Final Step: Ask for Screenshot (Your Exact Text)
  Api.editMessageCaption({
    chat_id: chat_id,
    message_id: msg_id,
    // Exact text from your screenshot
    caption: "*📷 KINDLY SEND PAYMENT SCREENSHOT TO VERIFY*",
    parse_mode: "Markdown"
  });

  // E. Wait for Photo
  Bot.run({
    command: "/onScreenshot",
    waitForAnswer: true
  });
  
  return; 
}

// --- PART 2: IF USER SENT PHOTO (FORWARD TO ADMIN) ---

// 1. Forward Photo to Admin (Fixed Syntax)
Api.forwardMessage({
  chat_id: admin_id,
  from_chat_id: chat.chatid,
  message_id: request.message_id
});

// 2. Admin Buttons (From Screenshot)
var adminButtons = [
  [{ text: "✅ Approve & Send Link", callback_data: "/approve " + user.telegramid }]
];

// 3. Send Alert to Admin (Using your Markdown style)
Api.sendMessage({
  chat_id: admin_id,
  text: "📩 *New Payment Proof*\n" +
        "👤 From: " + user.first_name + "\n" +
        "🆔 ID: `" + user.telegramid + "`\n" +
        "👇 Click below to approve:",
  parse_mode: "Markdown",
  reply_markup: { inline_keyboard: adminButtons }
});

// 4. Confirm to User (From Screenshot)
Bot.sendMessage("*✅ Screenshot Submitted!*\nPlease wait for the admin to verify.");
