import React, { useState,useEffect , useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "../App.css";
import MetamaskImg from "../assets/MetaMask-icon.png";
import PhontomImg from "../assets/Phantomwallet.png";
import WalletConnect from "../assets/Walletconnect.png";
import Coinbase from "../assets/Coinbase.png";
import { ethers } from 'ethers';

function Header() {
  const [otpStatus, setOtpStatus] = useState(false);
  const [loginStatus, setloginStatus] = useState(false);
  const [googleStatus, setgoogleStatus] = useState(false);
  const [email, setEmail] = useState("");
  const [isValid, setIsValid] = useState(false);
  const inputRefs = useRef([]);
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);


  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        // Request accounts from MetaMask
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setAccount(accounts[0]);

        // Initialize ethers provider and signer
        const newProvider = new ethers.providers.Web3Provider(window.ethereum);
        setProvider(newProvider);
        const newSigner = newProvider.getSigner();
        setSigner(newSigner);

        console.log('Connected account:', accounts[0]);
      } catch (error) {
        console.error('Error connecting to MetaMask:', error);
      }
    } else {
      alert('MetaMask is not installed. Please install it to connect.');
    }
  };

  useEffect(() => {
    // Optional: Auto-connect if already connected
    if (window.ethereum && window.ethereum.selectedAddress) {
      connectWallet();
    }
  }, []);
  
  const handleChange = (e, index) => {
    const value = e.target.value;
    if (!/^\d*$/.test(value)) return; // Only numbers allowed

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input if not last and value entered
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }

    // Close modal when all digits filled
    if (newOtp.every((digit) => digit !== "")) {
      setOtpStatus(false);
      setloginStatus(true);
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pasteData)) return;

    const newOtp = pasteData.split("");
    setOtp(newOtp);

    // Close modal when all digits filled
    if (newOtp.length === 6) {
      setOtpStatus(false);
      setloginStatus(true);
      setEmail("");
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    // Simple email validation pattern
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    setIsValid(valid);
  };

  const handleContinue = () => {
    if (!isValid) return;
    setOtpStatus(true);
    setloginStatus(false);
  };

  return (
    <div>
      {!loginStatus && (
        <button
          className="btn btn-primary"
          data-bs-target="#loginModal"
          data-bs-toggle="modal" 
          onClick={() => {
            setloginStatus(true);
          }}
        >
          Open Login Modal
        </button>
      )}
      {/* {loginStatus && ( */}
        <div
        class="modal fade" id="loginModal" tabindex="-1" aria-labelledby="loginModalLabel" aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered ">
            <div className="modal-content text-center colorr">
              <h5 className="modal-title mb-3 text-white" id="loginModalLabel" >
                Welcome to Polymarket
              </h5>

              <button
                className="btn btn-google w-100 mb-4 btn-primary"
                onClick={() => {
                  setgoogleStatus(true);
                }}
              >
                <img
                  className="m-2"
                  src="https://www.svgrepo.com/show/355037/google.svg"
                  alt="Google"
                />
                Continue with Google
              </button>

              <div className="divider">or</div>
              <div class="input-container">
                <input
                  type="email"
                  placeholder="Email address"
                  aria-label="Email address"
                  value={email}
                  onChange={handleEmailChange}
                />
                <button
                  type="button"
                  disabled={!isValid}
                  onClick={handleContinue}
                  className={!isValid ? "disabled" : ""}
                >
                  Continue
                </button>
              </div>

              <div class="wallet-icons">
                <div class="wallet-icon" onClick={connectWallet}>
                  <img src={MetamaskImg} alt="MetaMask" />
                </div>
                <div class="wallet-icon">
                  <img src={PhontomImg} alt="WalletConnect" />
                </div>
                <div class="wallet-icon">
                  <img src={WalletConnect} alt="Discord" />
                </div>
                <div class="wallet-icon">
                  <img src={Coinbase} alt="Other Wallet" />
                </div>
              </div>

              <p class="terms">
                <a href="#">Terms</a> • <a href="#">Privacy</a>
              </p>
            </div>
          </div>
        </div>
      {/* )} */}

      {otpStatus && (
        <div id="otpModal" className="popup-overlay">
          <div className="popup-box">
            <button
              className="close-btn"
              onClick={() => {
                setOtpStatus(false);
                setloginStatus(false);
              }}
            >
              &times;
            </button>

            <div className="icon-container">
              <img
                src="https://cdn-icons-png.flaticon.com/512/561/561127.png"
                alt="Email icon"
              />
            </div>

            <h3>Please enter the code sent to</h3>
            <p className="email">{email || "example@gmail.com"}</p>

            <div
              className="otp-inputs"
              onPaste={handlePaste} // Handle paste for all inputs
            >
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                />
              ))}
            </div>

            <p className="info">
              The Polymarket Staff will <b>NEVER</b> give you a code to enter.
              If someone gives you a code to enter, this is a <b>phishing</b>{" "}
              attempt and should be <b>reported</b> to Polymarket.
            </p>

            <p className="secured">
              Secured By{" "}
              <img src="https://magic.link/favicon.ico" alt="Magic" />{" "}
              <span>Magic</span>
            </p>
          </div>
        </div>
      )}
      {googleStatus && (
        <div class="popup-overlay">
          <div class="popup-box">
            <button
              class="close-btn"
              onClick={() => {
                setgoogleStatus(false);
              }}
            >
              &times;
            </button>
            <div class="icon-container">
              <img
                src="https://cdn-icons-png.flaticon.com/512/888/888857.png"
                alt="Network Icon"
              />
            </div>
            <h3>Switch to Mainnet</h3>
            <p class="info-text m-3">
              You’re currently on the <b>testnet</b>. Please switch to{" "}
              <b>mainnet</b> to continue with Google signup.
            </p>

            <button class="primary-btn">Switch to Mainnet</button>

            <p class="secured">
              Secured By{" "}
              <img src="https://magic.link/favicon.ico" alt="Magic" />{" "}
              <span>Magic</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Header;
