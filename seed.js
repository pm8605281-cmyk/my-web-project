/**
 * SEED SCRIPT — E-Ration Hub
 * Run: node seed.js
 * Inserts 100 Users + 10 Staff into MongoDB
 */

const mongoose = require("mongoose");
const User = require("./models/User");
const Staff = require("./models/Staff");
require("dotenv").config();

// ─── Tamil Names Pool ────────────────────────────────────────────
const tamilMaleNames = [
  "Murugan", "Rajan", "Selvam", "Karthik", "Anand", "Vijay", "Suresh",
  "Ramesh", "Ganesh", "Dinesh", "Mahesh", "Rajesh", "Arun", "Babu",
  "Chandran", "Durai", "Elumalai", "Gopal", "Hariharan", "Ilayaraja",
  "Jayakumar", "Kumar", "Logesh", "Mani", "Nathan", "Palani", "Prakash",
  "Ravi", "Senthil", "Tamil", "Udayakumar", "Velu", "Yogi", "Balu",
  "Chellapandi", "Arumugam", "Subramanian", "Thangavel", "Periyasamy"
];

const tamilFemaleNames = [
  "Kavitha", "Meena", "Priya", "Lakshmi", "Radha", "Selvi", "Devi",
  "Kamala", "Nalini", "Parvathi", "Valli", "Sumathi", "Saroja",
  "Malathi", "Geetha", "Hema", "Indira", "Jaya", "Kala", "Latha",
  "Malar", "Nithya", "Oviya", "Ponni", "Revathi"
];

const lastNames = [
  "Murugan", "Rajan", "Kumar", "Selvam", "Krishnan", "Pillai", "Nadar",
  "Gounder", "Thevar", "Naicker", "Yadav", "Pandian", "Chettiar",
  "Venkatesan", "Subramaniam", "Annamalai", "Palanisamy", "Ramasamy"
];

const districts = [
  "Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem",
  "Tirunelveli", "Vellore", "Erode", "Thoothukudi", "Dindigul",
  "Thanjavur", "Namakkal", "Kanchipuram", "Tiruppur", "Cuddalore"
];

const streets = [
  "Anna Nagar", "Gandhi Street", "Nehru Road", "Ambedkar Street",
  "Periyar Nagar", "Kamarajar Salai", "MGR Colony", "Rajaji Road",
  "Bharathiar Street", "Thiruvalluvar Nagar", "Patel Road",
  "Subash Chandra Bose Street", "Sardar Patel Nagar", "Indira Gandhi Road"
];

const cardTypes = ["PHH", "NPHH", "AAY"];
const cardTypeWeights = [60, 30, 10]; // PHH most common

// ─── Helper Functions ────────────────────────────────────────────
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function weightedCardType() {
  const r = Math.random() * 100;
  if (r < 60) return "PHH";
  if (r < 90) return "NPHH";
  return "AAY";
}

function randomMobile() {
  const prefixes = ["98", "97", "96", "95", "94", "93", "91", "90", "88", "87", "86"];
  return pickRandom(prefixes) + Math.floor(10000000 + Math.random() * 90000000).toString();
}

function randomFamilyMembers() {
  return Math.floor(2 + Math.random() * 7); // 2 to 8 members
}

// ─── Generate 100 Users ──────────────────────────────────────────
function generateUsers() {
  const users = [];
  const allNames = [...tamilMaleNames, ...tamilFemaleNames];

  for (let i = 1; i <= 100; i++) {
    const firstName = pickRandom(allNames);
    const lastName = pickRandom(lastNames);
    const cardNo = `RC${1000 + i}`; // RC1001 to RC1100
    const district = pickRandom(districts);
    const street = pickRandom(streets);

    users.push({
      name: `${firstName} ${lastName}`,
      cardNo: cardNo,
      mobile: randomMobile(),
      password: "user123",   // default password for demo
      role: "User",
      cardType: weightedCardType(),
      familyMembers: randomFamilyMembers(),
      address: `No.${Math.floor(1 + Math.random() * 200)}, ${street}, ${district}`,
      district: district,
      tempPassword: false,
    });
  }
  return users;
}

// ─── Generate 10 Staff ───────────────────────────────────────────
const staffData = [
  { name: "Arumugam Selvam",    staffId: "STF001", mobile: "9876543210", password: "staff123", status: "Active" },
  { name: "Kavitha Rajan",      staffId: "STF002", mobile: "9865432109", password: "staff123", status: "Active" },
  { name: "Murugan Pillai",     staffId: "STF003", mobile: "9854321098", password: "staff123", status: "Active" },
  { name: "Priya Krishnan",     staffId: "STF004", mobile: "9843210987", password: "staff123", status: "Active" },
  { name: "Senthil Kumar",      staffId: "STF005", mobile: "9832109876", password: "staff123", status: "Active" },
  { name: "Malathi Gounder",    staffId: "STF006", mobile: "9821098765", password: "staff123", status: "Active" },
  { name: "Durai Naicker",      staffId: "STF007", mobile: "9810987654", password: "staff123", status: "Active" },
  { name: "Valli Thevar",       staffId: "STF008", mobile: "9800876543", password: "staff123", status: "Active" },
  { name: "Gopal Venkatesan",   staffId: "STF009", mobile: "9790765432", password: "staff123", status: "On Leave" },
  { name: "Nalini Palanisamy",  staffId: "STF010", mobile: "9780654321", password: "staff123", status: "Active" },
];

// ─── Main Seed Function ──────────────────────────────────────────
async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected to:", process.env.MONGO_URI);

    // Clear existing data
    const deletedUsers = await User.deleteMany({ role: "User" });
    const deletedStaff = await Staff.deleteMany({});
    console.log(`🗑️  Cleared ${deletedUsers.deletedCount} existing users`);
    console.log(`🗑️  Cleared ${deletedStaff.deletedCount} existing staff`);

    // Insert Users
    const users = generateUsers();
    const insertedUsers = await User.insertMany(users);
    console.log(`✅ Inserted ${insertedUsers.length} Users successfully`);

    // Insert Staff
    const insertedStaff = await Staff.insertMany(staffData);
    console.log(`✅ Inserted ${insertedStaff.length} Staff successfully`);

    console.log("\n📋 SUMMARY:");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log(`👤 Total Users Inserted  : ${insertedUsers.length}`);
    console.log(`👨‍💼 Total Staff Inserted  : ${insertedStaff.length}`);
    console.log(`\n🔑 User Login  : Card No → RC1001 to RC1100 | Password → user123`);
    console.log(`🔑 Staff Login : Staff ID → STF001 to STF010 | Password → staff123`);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

    console.log("\n📊 Card Type Distribution:");
    const phh  = users.filter(u => u.cardType === "PHH").length;
    const nphh = users.filter(u => u.cardType === "NPHH").length;
    const aay  = users.filter(u => u.cardType === "AAY").length;
    console.log(`   PHH  (Priority Household)      : ${phh} users`);
    console.log(`   NPHH (Non-Priority Household)  : ${nphh} users`);
    console.log(`   AAY  (Antyodaya Anna Yojana)   : ${aay} users`);

    await mongoose.disconnect();
    console.log("\n🔌 MongoDB Disconnected. Seed Complete! ✅");
    process.exit(0);

  } catch (err) {
    console.error("❌ Seed Error:", err.message);
    process.exit(1);
  }
}

seed();
