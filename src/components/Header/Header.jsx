import React, { useState, useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "../../App.css";
import MetamaskImg from "../../assets/MetaMask-icon.png";
import PhontomImg from "../../assets/Phantomwallet.png";
import WalletConnect from "../../assets/Walletconnect.png";
import Coinbase from "../../assets/Coinbase.png";
import { ethers } from "ethers";
import { Link } from "react-router-dom";
import { IoSearch } from "react-icons/io5";
import { TbAlertCircleFilled } from "react-icons/tb";
import { GiHamburgerMenu } from "react-icons/gi";
import "./header.css";
import { toast } from "react-toastify";
import { IoNotificationsOutline } from "react-icons/io5";
import { IoIosArrowDown } from "react-icons/io";
import { RxCopy } from "react-icons/rx";

const Header = () => {
  //JOTHI START ONBOARD
  const [otpStatus, setOtpStatus] = useState(false);
  const [regstatus, setregstatus] = useState(false);
  const [HeaderStatus, setHeaderStatus] = useState(false);

  const [googleStatus, setgoogleStatus] = useState(false);
  const [email, setEmail] = useState("");
  const [isValid, setIsValid] = useState(false);
  const inputRefs = useRef([]);
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [dropdownStaus, setDropdownStaus] = useState(false)

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        // Request accounts from MetaMask
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setAccount(accounts[0]);
        setHeaderStatus(true);
        localStorage.setItem("HeaderStatus",true)
         toast.success("Login Successfully");

        if (accounts[0]) {
          window.location.reload();
        }
        console.log("Connected account:", accounts[0]);
      } catch (error) {
        console.error("Error connecting to MetaMask:", error);
      }
    } else {
      alert("MetaMask is not installed. Please install it to connect.");
    }
  };



  useEffect(() => {
    // Optional: Auto-connect if already connected
    if (window.ethereum && window.ethereum.selectedAddress) {
      connectWallet();
    }
    setHeaderStatus(localStorage.getItem("HeaderStatus")??false)
  }, []);

  // const handleChange = (e, index) => {
  //   const value = e.target.value;
  //   if (!/^\d*$/.test(value)) return; // Only numbers allowed

  //   const newOtp = [...otp];
  //   newOtp[index] = value;
  //   setOtp(newOtp);

  //   // Move to next input if not last and value entered
  //   if (value && index < 5) {
  //     inputRefs.current[index + 1].focus();
  //   }

  //   // Close modal when all digits filled
  //   if (newOtp.every((digit) => digit !== "")) {
  //     setOtpStatus(false);
  //     setregstatus(true);
  //   }
    
  // };

   const handleChange = (e, index) => {
    const value = e.target.value;
    if (/^\d$/.test(value) || value === "") {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < otp.length - 1) {
        inputRefs.current[index + 1].focus();
      }

      if (newOtp.every((digit) => digit !== "")) {
        setOtpStatus(false);
                setregstatus(false);
                setHeaderStatus(true)
        toast.success("Register Successfully");
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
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
      toast.success("verified sucessfull,continue to sign in")
      setOtpStatus(false);
      setregstatus(true);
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
    setregstatus(false);
  };
  const handleContinue_login = () => {
    if (!isValid) return;
    setregstatus(false); 
     setHeaderStatus(true);
        localStorage.setItem("HeaderStatus",true)
         toast.success("Login Successfully");

  };

  //JOTHI END ONBOARD
  return (
    <>
      <div className="header_Main">
        <div className="header_lft">
          <Link>
            <img
              src={
                new URL("../../assets/image/logo_icon.webp", import.meta.url)
              }
            />
            Polymarket
            <span></span>
          </Link>
          <div className="header_iputwrp">
            <div className="header_iput">
              <span>
                <IoSearch />
              </span>
              <input placeholder="Search polymarket" />
              <span className="slash">/</span>
            </div>
            <div className="head_howAler">
              {" "}
              <TbAlertCircleFilled /> How it works
            </div>
          </div>
        </div>
        <div className="header_rgt">
          {!HeaderStatus ? (
            <>
              <button
                className=" login"
                data-bs-target="#loginModal2"
                data-bs-toggle="modal"
                onClick={() => {
                  setregstatus(true);
                }}
              >
                Sign In
              </button>
              <button
                className=" signup"
                data-bs-target="#loginModal"
                data-bs-toggle="modal"
                onClick={() => {
                  setregstatus(true);
                }}
              >
                Sign Up
              </button>
              <div className="headr_hambur">
            <GiHamburgerMenu />
          </div>
            </>
          ) : (
            <div className="after_login_rgt">
                <div className="porfol_headr">
                    <h6>Portfolio</h6>
                    <span>$0.00</span>
                </div>
                <div className="cash_headr">
                    <h6>Cash</h6>
                    <span>$0.00</span>
                </div>
                <button className="deposit_header">
                    Deposit
                </button>
                <span className="notification"><IoNotificationsOutline /></span>
                <div className="profile_wrp_main" onMouseEnter={() => {setDropdownStaus(true)}} onMouseLeave={()=>{setDropdownStaus(false)}}>
                    <div className="profile_wrp">
                        <span></span>
                        <IoIosArrowDown />
                    </div>
                    <div className={`proDrop ${dropdownStaus ? 'proDrop_active' : ''}`}>
                        <ul>
                            <div className="profile_text_wrp">
                            <img  src={new URL("../../assets/image/profile.jfif",import.meta.url)} />
                            <div className="profile_text">
                                <h5>0xA27A4CFAd...</h5>
                                <span>0xA27A...2D67 <RxCopy /></span>
                            </div>
                        </div>
                            <li>
                                Leaderboard
                            </li>
                            <li>
                                Rewards
                            </li>
                            <li>
                                Watchlist
                            </li>
                            <li>
                                Accuracy
                            </li>
                            <li>
                                Documentation
                            </li>
                            <li>
                                Terms of Use
                            </li>
                            <li>
                                <button onClick={() => {
                                    localStorage.removeItem('HeaderStatus')
                                    setHeaderStatus(false)
                                    setDropdownStaus(false)
                                }}>Logout</button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
          )}
        </div>
      </div>

      {/* {regstatus && ( */}
      <div
        class="modal fade"
        id="loginModal"
        tabindex="-1"
        aria-labelledby="loginModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered ">
          <div className="modal-content text-center colorr">
            <h5 className="modal-title mb-3 text-white" id="loginModalLabel">
              Welcome to Polymarket
            </h5>
            <button
              className="close-btn"
              data-bs-dismiss="modal"
              onClick={() => {
                setgoogleStatus(false);
                setregstatus(false);
              }}
            >
              &times;
            </button>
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
                data-bs-dismiss="modal"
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
      {/* // )} */}

      {otpStatus && (
        <div id="otpModal" className="popup-overlay">
          <div className="popup-box">
            <button
              className="close-btn"
              onClick={() => {
                setOtpStatus(false);
                setregstatus(false);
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
            style={{ width: "40px", fontSize: "20px", textAlign: "center" }}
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

            <button class="primary-btn mainnetswitch mb-2">
              Switch to Mainnet
            </button>

            <p class="secured">
              Secured By{" "}
              <img src="https://magic.link/favicon.ico" alt="Magic" />{" "}
              <span>Magic</span>
            </p>
          </div>
        </div>
      )}

      <div
        class="modal fade"
        id="loginModal2"
        tabindex="-1"
        aria-labelledby="loginModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered ">
          <div className="modal-content text-center colorr">
            <h5 className="modal-title mb-3 text-white" id="loginModalLabel">
              Welcome to Polymarket
            </h5>
            <button
              className="close-btn"
              data-bs-dismiss="modal"
              onClick={() => {
                setgoogleStatus(false);
                setregstatus(false);
              }}
            >
              &times;
            </button>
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
                onClick={handleContinue_login}
                className={!isValid ? "disabled" : ""}
                data-bs-dismiss="modal"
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
    </>
  );
};

export default Header;
