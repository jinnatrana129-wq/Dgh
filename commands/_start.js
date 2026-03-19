/*CMD
  command: /start
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* Command: /start */

// 1. PREVENT CRASH FROM EMPTY PARAMS
var referrer = "";
try { referrer = params || ""; } catch (e) {}

// 2. GET PROPERTIES & FALLBACKS (Using a real dummy image to prevent crashes)
var start_image = Bot.getProperty('start_image');
if (!start_image || start_image == "") {
    // Agar property mein image nahi hai, toh yeh default image jayegi
    start_image = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/300px-No_image_available.svg.png';
}

var start_text = Bot.getProperty('start_text') || '👋 Welcome to the Bot!';

// ADMIN ID
var admin_id = '8591034628'; 

// Safety check for Chat ID
var current_chat_id = chat ? chat.chatid : user.telegramid;

// 3. SAVE NEW USER TRACKING & NOTIFICATIONS
var isExisting = User.getProperty('AlreadyJoined');

if (!isExisting) {
    User.setProperty('AlreadyJoined', true, 'boolean');

    // A. Admin Notification
    try {
        var username = user.username ? '@' + user.username : 'No Username';
        var safeName = user.first_name ? user.first_name.replace(/</g, "") : "User";

        Api.sendMessage({
            chat_id: admin_id,
            text: "<b>🔔 New User Notification</b>\n\n" +
                "<b>👤 Name:</b> " + safeName + "\n" +
                "<b>🆔 ID:</b> <code>" + user.telegramid + "</code>\n" +
                "<b>🔗 Link:</b> <a href='tg://user?id=" + user.telegramid + "'>Profile</a>\n" +
                "<b>👤 Username:</b> " + username,
            parse_mode: 'html'
        });
    } catch (e) {}

    // B. Referral Points logic
    if (referrer && referrer != user.telegramid) {
        try {
            if (typeof Libs !== 'undefined' && Libs.ResourcesLib) {
                var res = Libs.ResourcesLib.anotherChatRes("invite_points", referrer);
                res.add(1);
                Bot.sendMessageToChat(referrer, "<b>New Referral!</b>\n\nYou earned 1 point!");
            }
        } catch (e) {}
    }
}

// 4. INLINE BUTTONS
var demo_link = 'https://t.me/LATE_NIGHT_DEMO_BOT';
var inline_buttons = [
    [{ text: "💎 UNLOCK ALL COLLECTIONS💎", callback_data: 'get_premium' }],
    [{ text: "💠 SEE DEMO 💠", url: demo_link }]
];

var footer_text = "\n\n💎 Instant & Lifetime Access after payment For You!\n👇 Click <b>UNLOCK ALL COLLECTIONS</b> and get your entry now!";

// 5. SEND PHOTO (WITH ERROR HANDLING)
try {
    Api.sendPhoto({
        chat_id: current_chat_id,
        photo: start_image,
        caption: start_text + footer_text,
        parse_mode: 'html',
        reply_markup: { inline_keyboard: inline_buttons }
    });
} catch (err) {
    Bot.sendMessage("⚠️ Image send karne mein error aaya. Kripya app mein 'start_image' property ko sahi URL ke sath set karein.");
}

// 6. SEND BOLD BOTTOM MENU (WITH ERROR HANDLING)
try {
    Api.sendMessage({
        chat_id: current_chat_id,
        text: "<b>🔥 ONLY FOR U 🔥</b>",
        parse_mode: 'html',
        reply_markup: {
            keyboard: [
                [{ text: "💎𝐔𝐍𝐋𝐎𝐂𝐊 𝐂𝐎𝐋𝐋𝐄𝐂𝐓𝐈𝐎𝐍💎" }],
                [{ text: "𝐈 𝐇𝐀𝐕𝐄 𝐏𝐀𝐈𝐃 ✅" }]
            ],
            resize_keyboard: true,
            one_time_keyboard: false
        }
    });
} catch (err) {
    Bot.sendMessage("⚠️ Bottom menu send karne mein error aaya.");
}

// 7. SAVE TO BROADCAST LIST
try {
    var userList = Bot.getProperty('userList') || [];
    if (!Array.isArray(userList)) { userList = []; }

    if (userList.indexOf(user.telegramid) === -1) {
        userList.push(user.telegramid);
        Bot.setProperty('userList', userList, 'json');
    }
} catch (e) {}

