const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function handleIdentify({ email, phoneNumber }) {
  console.log("Incoming identify request:", { email, phoneNumber });

  // dummy response
  return {
    primaryContactId: null,
    emails: email ? [email] : [],
    phoneNumbers: phoneNumber ? [phoneNumber] : [],
    secondaryContactIds: [],
  };
}

module.exports = { handleIdentify };
