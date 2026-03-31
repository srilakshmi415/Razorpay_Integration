const axios = require("axios");

async function publishMessage() {
  try {
    const username = "0de9f92b95fb02df";
    const password = "9B1LAucdkF32qFoqyBfkLjcK5WkIkriK7fcecy33NMgI";

    // Convert to Base64
    const credentials = Buffer.from(`${username}:${password}`).toString("base64");
    console.log("credentials",credentials);
    
    const response = await axios.post(
      "http://ippomqtt.ippostore.com:18084/api/v5/publish",
      {
        payload_encoding: "plain",
        topic: "/sys/a1XBXDVLZVq/laterpeinpayment/thing/service",
        qos: 0,
        payload: "EN|UPI|AMOUNT:10.00||",
        retain: false
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Basic ${credentials}`
        }
      }
    );

    console.log("Success Response:", response.data);
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
  }
}

publishMessage();