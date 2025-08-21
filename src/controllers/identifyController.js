const { handleIdentify } = require("../services/contactService");

async function identifyContact(req, res) {
  try {
    const { email, phoneNumber } = req.body;

    if (!email && !phoneNumber) {
      return res.status(400).json({ error: "Email or Phone Number required" });
    }

    const result = await handleIdentify({ email, phoneNumber });

    return res.json({ contact: result });
  } catch (err) {
    console.error("Error in identifying contact ", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

module.exports = { identifyContact };
