// const crypto = require("crypto");
// require("dotenv").config(); // Load environment variables

// // Retrieve the wallet address and secret key from .env
// const walletAddress = process.env.TON_WALLET_ADDRESS;
// const secretKey = process.env.SECRET_KEY;

// // Function to generate HMAC signature (for request validation)
// const generateHMACSignature = (data, secretKey) => {
//   return crypto.createHmac("sha256", secretKey).update(data).digest("hex");
// };

// // Function to validate transaction using HMAC
// const validateTransaction = (transactionData, receivedSignature, secretKey) => {
//   const expectedSignature = generateHMACSignature(transactionData, secretKey);
//   return expectedSignature === receivedSignature;
// };

// // Function to verify payment
// const verifyPayment = (paymentDetails) => {
//   // Validate wallet address (the wallet address should match the one in .env)
//   if (paymentDetails.walletAddress !== walletAddress) {
//     throw new Error("Invalid wallet address.");
//   }

//   // Check if the payment amount is greater than 0
//   if (paymentDetails.amount <= 0) {
//     throw new Error("Invalid payment amount.");
//   }

//   // Verify the transaction signature (for extra security)
//   const signature = paymentDetails.signature; // The signature sent by the client
//   const dataToVerify = `${paymentDetails.walletAddress}:${paymentDetails.amount}:${paymentDetails.transactionReference}`;

//   // Validate the signature using the secret key
//   if (!validateTransaction(dataToVerify, signature, secretKey)) {
//     throw new Error("Invalid signature.");
//   }

//   return true; // Payment is valid
// };

// module.exports = { verifyPayment };
