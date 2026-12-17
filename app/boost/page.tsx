"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import crypto from "crypto";
import axios from "axios";
import Loader from "../../Loader";
import "./BoostPage.css";

interface StockLimit {
  fxckedUpBagsLimit: number;
  humanRelationsLimit: number;
}

const BoostPage: React.FC = () => {
  const [fxckedUpBagsQty, setFxckedUpBagsQty] = useState(0);
  const [humanRelationsQty, setHumanRelationsQty] = useState(0);
  const [email, setEmail] = useState("");
  const [uniqueCode, setUniqueCode] = useState("");
  const [referralId, setreferralId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [telegramId, setTelegramId] = useState<string | null>(null);
  const [stockLimit, setStockLimit] = useState<StockLimit>({
    fxckedUpBagsLimit: 10000,
    humanRelationsLimit: 20000,
  });
  const [showFuckedUpInfo, setShowFuckedUpInfo] = useState(false);
  const [showHumanRelationsInfo, setShowHumanRelationsInfo] = useState(false);

  const totalBooks = fxckedUpBagsQty + humanRelationsQty;
  const totalTappingRate = fxckedUpBagsQty * 5 + humanRelationsQty * 2;
  const totalCoins = fxckedUpBagsQty * 100000 + humanRelationsQty * 70000;
  const totalTon = totalBooks * 1;
  const [referralLink, setReferralLink] = useState<string>('');

  useEffect(() => {
    // Fetch initial stock data
    const fetchStockData = async () => {
      try {
        const response = await axios.get("/api/stock");
        const data = response.data;

        setStockLimit({
          fxckedUpBagsLimit: data.fxckedUpBagsLimit || 10000,
          humanRelationsLimit: data.humanRelationsLimit || 20000,
        });
      } catch (error) {
        console.error("Error fetching stock data:", error);
      }
    };

    fetchStockData();

    // Fetch Telegram user details (if available)
    const telegramUser = Telegram.WebApp.initDataUnsafe?.user;
    if (telegramUser) {
      setTelegramId(telegramUser.id.toString());
    }
  }, []);

  const handlePurchase = async (paymentMethod: string) => {
    if (!email) {
      alert("Please enter your email to proceed with the purchase.");
      return;
    }
    if (totalBooks === 0) {
      alert("Please select at least one book to purchase.");
      return;
    }
    if (
      fxckedUpBagsQty > stockLimit.fxckedUpBagsLimit ||
      humanRelationsQty > stockLimit.humanRelationsLimit
    ) {
      alert("Not enough stock available.");
      return;
    }

    setLoading(true);
    const payload = {
      email,
      paymentMethod,
      fxckedUpBagsQty,
      humanRelationsQty,
      telegramId,
      totalTappingRate,
      totalCoins,
    };

  
    try {
      const response = await axios.post("/api/purchase", payload);

      if (response.status === 200) {
        alert("Purchase successful! Check your email for details.");
        setFxckedUpBagsQty(0);
        setHumanRelationsQty(0);
        setMessage(response.data.message);

        // Refresh stock limits after purchase
        const stockResponse = await axios.get("/api/stock");
        const stockData = stockResponse.data;
        setStockLimit({
          fxckedUpBagsLimit: stockData.fxckedUpBagsLimit,
          humanRelationsLimit: stockData.humanRelationsLimit,
        });
      } else {
        alert(response.data.error || "An error occurred during the purchase.");
      }
    } catch (error) {
      console.error("Purchase failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCodeRedemption = async () => {
    if (!uniqueCode || !email || !referralLink) {
      alert("Please enter all required fields: Unique Code, Email, and Referral Link.");
      return;
    }
  
    try {
      const userId = telegram.initDataUnsafe?.user?.id; // Retrieve Telegram ID
      if (!userId) {
        setMessage("Unable to retrieve your Telegram ID. Please try again.");
        return;
      }
  
      // Extract the referral user ID from the referral link
      const referralId = extractUserIdFromReferralLink(referralLink);
      if (!referralId) {
        setMessage("Invalid referral link.");
        return;
      }
  
      const response = await axios.post("/api/redeemCode", {
        userId,
        email,
        uniqueCode,
        referralId, // Extracted referral ID from the link
      });
  
      if (response.status === 200) {
        setMessage("Code redeemed successfully! You have earned 100,000 Shells!");
      } else {
        setMessage(response.data.error || "An error occurred. Please try again.");
      }
    } catch (error) {
      console.error("Error during code redemption:", error);
      setMessage("An error occurred. Please try again.");
    }
  };
  
  const extractUserIdFromReferralLink = (link: string): string | null => {
    try {
      const url = new URL(link);  // This helps parse the referral URL
      const startParam = url.searchParams.get("startapp");
      return startParam; // Return the user ID or null if not found
    } catch (error) {
      console.error("Invalid referral link format", error);
      return null;
    }
  };
  
  

  return (
    <div className="boost-page">
      {loading && <Loader />}
      <Link href="/">
        <img
          src="/images/info/output-onlinepngtools (6).png"
          width={24}
          height={24}
          alt="back"
        />
      </Link>
      <h1>Ahh.. I see you want some boost!</h1>
      <p>Easy peasy! Buy a book in our marketplace for a boost!</p>

      <div className="books-container">
        {/* Fxcked Up Bags */}
        <div className="book-card">
          <div className="book-header">
            <img src="/images/fuckedup.jpg" alt="fuckedup" />
            <h2>FxckedUpBags</h2>
            <span
              className="info-icon"
              onClick={() => setShowFuckedUpInfo(!showFuckedUpInfo)}
            >
              ℹ️
            </span>
            {showFuckedUpInfo && (
              <div className="info-popup">
                <button onClick={() => setShowFuckedUpInfo(false)}>X</button>
                <p>FxckedUpBags by <b>AlexanderTheSage</b> explores personal transformation and self-discipline, focusing on how mindset and choices shape success. It challenges readers to confront ways they may be sabotaging their goals or "messing up their bags" by missing opportunities or wealth. Through practical strategies, the book emphasizes shifting language from "I will" to "I am going to," helping readers take control and align actions with long-term goals. It also critiques hustle culture and encourages a balanced approach to ambition, empowering readers to unlock their true potential.</p>
              </div>
            )}
          </div>
          <p>+5 Tapping Rate</p>
          <p>+100,000 Shells per Copy</p>
          <input
            type="number"
            value={fxckedUpBagsQty || ""}
            onChange={(e) => setFxckedUpBagsQty(Number(e.target.value))}
            placeholder={`Available: ${stockLimit.fxckedUpBagsLimit}`}
          />
          <span className="counter-text">{`${stockLimit.fxckedUpBagsUsed}/${stockLimit.fxckedUpBags} sold`}</span>
        </div>
        {/* Human Relations */}
        <div className="book-card">
          <h2>Human Relations</h2>
          <span
            className="info-icon"
            onClick={() => setShowHumanRelationsInfo(!showHumanRelationsInfo)}
          >
            ℹ️
          </span>
          {showHumanRelationsInfo && (
            <div className="info-popup">
              <button onClick={() => setShowHumanRelationsInfo(false)}>X</button>
              <p>The book Human Relations by <b>Kennedy E. O.</b> was inspired by the need to properly educate individuals about the nature of life and its existence using the principles of human relations. The book which is in fourteen chapters discusses in detail the process of human relations as a tool for a better life and the best tool to deal with all individuals you meet in life, while using the principles of human relations as basis for achieving greatness. It also explores many solutions to the challenges we face as humans in making ourselves sociable and accepted</p>
            </div>
          )}
          <p>+2 Tapping Rate</p>
          <p>+70,000 Shells per Copy</p>
          <input
            type="number"
            value={humanRelationsQty || ""}
            onChange={(e) => setHumanRelationsQty(Number(e.target.value))}
            placeholder={`Available: ${stockLimit.humanRelationsLimit}`}
          /> <span className="counter-text">{`${stockLimit.humanRelationsUsed}/${stockLimit.humanRelations} sold`}</span>
        </div>
      </div>

      {/* Summary */}
      <div className="summary-container">
        <p>Total Tapping Rate: {totalTappingRate}</p>
        <p>Total Coins: {totalCoins}</p>
        <p>Total Ton: {totalTon}</p>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />
      </div>

      {/* Payment Buttons */}
      <div className="payment-buttons">
        <button onClick={() => handlePurchase("Ton")}>Pay with Ton</button>
        <button onClick={() => handlePurchase("Card")}>Pay with Card</button>
      </div>

      {/* Code Redemption */}
      <div className="code-section">
        <h3>Redeem with Unique Code</h3>
        <input
          type="text"
          value={uniqueCode}
          onChange={(e) => setUniqueCode(e.target.value)}
          placeholder="Unique Code"
        />
        <input
  type="text"
  value={referralLink}
  onChange={(e) => setReferralLink(e.target.value)}
  placeholder="Enter Referral Link"
/>

        <button onClick={handleCodeRedemption}>Redeem</button>
      </div>

      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default BoostPage;
