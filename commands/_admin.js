/*CMD
  command: /admin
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

/* Command: /admin */

var admin_id = String(Bot.getProperty("admin_id"));
var my_id = String(user.telegramid);
var owner_id = '5954805592'; // Your Owner ID

if (my_id == owner_id || my_id == admin_id) {

  // --- GET STATS & SETTINGS ---
  var total_sales = Libs.ResourcesLib.anotherChatRes("total_sales", "global").value() || 0;
  var total_revenue = Libs.ResourcesLib.anotherChatRes("total_revenue", "global").value() || 0;

  var current_price = Bot.getProperty("price") || "Not Set";
  var current_upi = Bot.getProperty("upi_id") || "Not Set";

  // Checks if private link is active
  var link_status = Bot.getProperty("channel_link") ? "✅ Active" : "❌ Not Set";

  // --- DASHBOARD MESSAGE ---
  var msg = "<b>👮‍♂️ ADMIN CONTROL PANEL</b>\n" +
    "➖➖➖➖➖➖➖➖➖➖\n" +
    "<b>📊 BUSINESS STATISTICS</b>\n" +
    "💎 <b>Premium Sold:</b> " + total_sales + "\n" +
    "💰 <b>Total Revenue:</b> ₹" + total_revenue + "\n" +
    "➖➖➖➖➖➖➖➖➖➖\n" +
    "<b>⚙️ BOT SETTINGS</b>\n" +
    "🏷 <b>Price:</b> ₹" + current_price + "\n" +
    "🏦 <b>UPI:</b> <code>" + current_upi + "</code>\n" +
    "🔗 <b>Pvt Link:</b> " + link_status;

  // --- BUTTONS ---
  var buttons = [
    // Row 1
    [{ title: "💰 EDIT PRICE", command: "/set_price" }, { title: "💳 EDIT UPI ID", command: "/set_upi" }],
    // Row 2
    [{ title: "🔗 SET PVT LINK", command: "PVT" }, { title: "📄 SET PROOFS", command: "/set_proof" }],
    // Row 3
    [{ title: "📢 BROADCAST", command: "/BRO" }, { title: "💻 DEMO LINK", command: "/set_demo" }],
    // Row 4
    [{ title: "💬 START TEXT", command: "/set_start_msg" }, { title: "🖼 START IMAGE", command: "/set_image" }],
    
    // Row 5: Preview Button
    [{ title: "👁 SET PREVIEW (10s)", command: "/set_preview" }],

    // --- ✅ NEW DEMO BUTTONS ---
    // Make sure you created the /add_demo_help and /clear_demos commands!
    [{ title: "➕ ADD DEMO (VID)", command: "/add_demo_help" }, { title: "🗑 CLEAR DEMOS", command: "/clear_demos" }],
    
    // Row 7: Contact & Admin
    [{ title: "👤 CONTACT", command: "/set_contact" }, { title: "⚠️ CHANGE ADMIN", command: "/change_admin" }]
  ];

  Bot.sendInlineKeyboard(buttons, msg, { parse_mode: "HTML" });

} else {
  // This else block only runs if you are NOT the admin
  Bot.sendMessage("❌ Access Denied");
}
