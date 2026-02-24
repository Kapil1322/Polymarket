import React, { useEffect, useState } from 'react'
import './trending.css'
import noDataFound from "../../assets/image/NDF 1.png";
import Header from '../../components/Header/Header'
import { TabContent, TabContent2 } from './data'
import { HiOutlineTrendingUp } from "react-icons/hi";
import { VscSettings } from "react-icons/vsc";
import { FaRegBookmark } from "react-icons/fa6";

import { Modal } from 'bootstrap';
// import { useNavigate } from "react-router-dom";
import { useLocation, useNavigate } from "react-router-dom";

import { MdOutlineBookmarkBorder } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { Link } from 'react-router-dom';
import Flashicon from "../../assets/Flashicon.png"
import Transfer from "../../assets/Flashicon.png"
import Cardicon from "../../assets/Cardicon.png"
import VISACardlogos from "../../assets/VISACardlogos.png"
import Paypalicon from "../../assets/Paypalicon.png"

import axios from 'axios';
import Cryptocoinlogos from "../../assets/Cryptocoinlogos.png"


import { ImGift } from "react-icons/im";
import { IoClose } from "react-icons/io5";
import { Range } from "react-range";
import { GiHamburgerMenu } from "react-icons/gi"
import { GoBookmark } from "react-icons/go";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // ensures modal JS & backdrop work
// import "@fortawesome/fontawesome-free/css/all.min.css";


import { IoIosArrowBack } from "react-icons/io";
import { TbAlertCircleFilled } from "react-icons/tb";
import { RxCopy } from "react-icons/rx";
import { AiFillDollarCircle } from "react-icons/ai";
import Select, { components } from 'react-select';
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

const Supportedtoken = [
  { value: 'BTC', label: 'BTC', image: `../../assets/image/coinImg1.webp` },
  { value: 'USDC', label: 'USDC', image: `../../assets/image/coinImg4.webp` },
  { value: 'BNB', label: 'BNB', image: `../../assets/image/coinImg3.webp` },
  { value: 'ETH', label: 'ETH', image: `../../assets/image/coinImg2.webp` },
];

const Supportedchain = [
  { value: 'Bitcoin', label: 'Bitcoin', image: `../../assets/image/coinImg1.webp`, minValue: 'Min $3' },
  { value: 'Solana', label: 'Solana', image: `../../assets/image/coinImg5.webp`, minValue: 'Min $10' },
  { value: 'BSC', label: 'BSC', image: `../../assets/image/coinImg3.webp`, minValue: 'Min $20' },
  { value: 'Ethereum', label: 'Ethereum', image: `../../assets/image/coinImg2.webp`, minValue: 'Min $2' },
];

const marketsAll = [
  {
    id: 1,
    question: "Largest Company end of January?",
    options: [
      { label: "NVIDIA", percent: "97%" },
      { label: "Apple", percent: "2%" },
      { label: "Microsoft", percent: "<1%" },
      { label: "Alphabet", percent: "<1%" }
    ],
    volume: "$6m",
    img: "https://res.cloudinary.com/dqtdd1frp/image/upload/v1762934317/largest-company-eoy-KS99l6lbxfCc_ctripx.webp",
    category: "Politics",
    design: "design1",
    yes: "Yes",
    no: "No",
    rewards: "700",
    coords: [38.9072, -77.0369],
    date: "2026-01-12"
  },
  {
    id: 2,
    question: "What price will gold close at in 2026? ($2500-3200)",
    options: [
      { label: "<$2,500", percent: "1%" },
      { label: "$2,500-$2,600", percent: "<1%" },
      { label: "$2,600-$2,700", percent: "<1%" },
      { label: "$2,700-$2,800", percent: "<1%" }
    ],
    volume: "$3m",
    rewards: "1260",
    yes: "Yes",
    no: "No",
    design: "design1",
    img: "https://res.cloudinary.com/dqtdd1frp/image/upload/v1763010920/what-price-will-gold-close-at-in-2025-DzZIsuy0XZEH_rj1txf.webp",
    category: "Politics",
    coords: [38.9072, -77.0369],
    date: "2026-01-12"
  },
  {
    id: 3,
    question: "Next CEO of X?",
    options: [
      { label: "No CEO announced", percent: "95%" },
      { label: "Grok", percent: "2%" },
      { label: "Nikita Bier", percent: "1%" },
      { label: "Elon Musk", percent: "1%" }
    ],
    rewards: "830",
    design: "design1",
    yes: "Yes",
    no: "No",
    img: "https://res.cloudinary.com/dqtdd1frp/image/upload/v1763011039/next-ceo-of-x-as22jPysBFVW_dujgus.webp",
    volume: "$677k",
    category: "Politics",
    coords: [39.0997, -94.5786],
    date: "2026-01-31"
  },
  {
    id: 4,
    question: "What will Meta (META) hit in January 2026?",
    options: [
      { label: "↑ $960", percent: "<1%" },
      { label: "↑ $910", percent: "<1%" },
      { label: "↑ $870", percent: "1%" },
      { label: "↑ $830", percent: "2%" }
    ],
    volume: "$750k",
    category: "Sports",
    yes: "Yes",
    no: "No",
    rewards: "30",
    design: "design1",
    img: "https://res.cloudinary.com/dqtdd1frp/image/upload/v1763011151/meta-logo-a093fc9ccc_pm0q9k.webp",
    coords: [39.0997, -94.5786],
    date: "2026-01-31"
  },
  {
    id: 5,
    question: "Who will replace Musk as Tesla CEO?",
    options: [
      { label: "No CEO announced", percent: "97%" },
      { label: "Tom Zhu", percent: "1%" },
      { label: "Andy Jassy", percent: "<1%" },
      { label: "Drew Baglino", percent: "<1%" }
    ],
    volume: "$933k",
    category: "Sports",
    yes: "Yes",
    no: "No",
    rewards: "30",
    design: "design1",
    img: "https://res.cloudinary.com/dqtdd1frp/image/upload/v1763011252/who-will-replace-musk-as-tesla-ceo-UezWu09XQ2H1_ikhkeb.webp",
    coords: [39.0997, -94.5786],
    date: "2026-01-31"
  },
  {
    id: 6,
    question: "What will Tesla (TSLA) hit in January 2026?",
    options: [
      { label: "↑ $615", percent: "1%" },
      { label: "↑ $578", percent: "3%" },
      { label: "↑ $548", percent: "8%" },
      { label: "↑ $495", percent: "9%" }
    ],
    volume: "$264k",
    img: "https://res.cloudinary.com/dqtdd1frp/image/upload/v1763011371/tsla-logo-d87fa7d05b_mcewvu.webp",
    category: "Sports",
    design: "design1",
    yes: "Yes",
    no: "No",
    rewards: "0",
    coords: [38.9072, -77.0369],
    date: "2026-01-12"
  },
  {
    id: 7,
    question: "2nd Largest company end of January?",
    options: [
      { label: "Apple", percent: "87%" },
      { label: "Microsoft", percent: "12%" },
      { label: "NVIDIA", percent: "1%" },
      { label: "Alphabet", percent: "1%" }
    ],
    volume: "$727k",
    img: "https://res.cloudinary.com/dqtdd1frp/image/upload/v1762934317/largest-company-eoy-KS99l6lbxfCc_ctripx.webp",
    category: "Sports",
    design: "design1",
    yes: "Yes",
    no: "No",
    rewards: "155",
    coords: [38.9072, -77.0369],
    date: "2026-01-12"
  },
  {
    id: 8,
    question: "Will S&P 500 (SPX) finish week of January 12 above___?",
    options: [
      { label: "5,550", percent: "100%" },
      { label: "5,625", percent: "100%" },
      { label: "5,850", percent: "100%" },
      { label: "5,925", percent: "100%" }
    ],
    volume: "$58k",
    img: "https://res.cloudinary.com/dqtdd1frp/image/upload/v1763011741/s-and-p-500-1e40af6979_p0b7p3.webp",
    category: "Sports",
    design: "design1",
    yes: "Yes",
    no: "No",
    rewards: "165",
    coords: [38.9072, -77.0369],
    date: "2026-01-12"
  },
  {
    id: 9,
    question: "What will NVIDIA (NVDA) hit in January 2026?",
    options: [
      { label: "↑ $288", percent: "1%" },
      { label: "↑ $268", percent: "3%" },
      { label: "↑ $252", percent: "3%" },
      { label: "↑ $236", percent: "7%" }
    ],
    volume: "$435k",
    category: "Finance",
    rewards: "50",
    design: "design1",
    yes: "Yes",
    no: "No",
    img: "https://res.cloudinary.com/dqtdd1frp/image/upload/v1763011859/nvidia-log-a76bc5737f_d7m0th.webp",
    coords: [37.7749, -122.4194],
    date: "2026-01-15"
  },
  {
    id: 10,
    question: "What will Rocket Lab (RKLB) hit in January 2026?",
    options: [
      { label: "↑ $98", percent: "1%" },
      { label: "↑ $90", percent: "2%" },
      { label: "↑ $82", percent: "5%" },
      { label: "↑ $76", percent: "9%" }
    ],
    volume: "$147k",
    category: "Finance",
    rewards: "300",
    design: "design1",
    yes: "Yes",
    no: "No",
    img: "https://res.cloudinary.com/dqtdd1frp/image/upload/v1763012002/RocketLab-7799e3b115_khuv1m.webp",
    coords: [37.7749, -122.4194],
    date: "2026-01-15"
  },
  {
    id: 11,
    question: "What will Google (GOOGL) hit in January 2026?",
    options: [
      { label: "↑ $380", percent: "1%" },
      { label: "↑ $355", percent: "1%" },
      { label: "↑ $335", percent: "8%" },
      { label: "↑ $315", percent: "22%" }
    ],
    volume: "$140k",
    img: "https://res.cloudinary.com/dqtdd1frp/image/upload/v1763012099/google-logo-51fafe5265_jm3azi.webp",
    category: "Sports",
    design: "design1",
    yes: "Yes",
    no: "No",
    rewards: "420",
    coords: [38.9072, -77.0369],
    date: "2026-01-12"
  },
  {
    id: 12,
    question: "Will NYSE Composite (NYA) finish week of January 12 above___?",
    options: [
      { label: "18,600", percent: "100%" },
      { label: "18,750", percent: "100%" },
      { label: "18,900", percent: "100%" },
      { label: "19,050", percent: "100%" },
      { label: "19,200", percent: "100%" }
    ],
    volume: "$31k",
    img: "https://res.cloudinary.com/dqtdd1frp/image/upload/v1763012955/nya-54209ff5ad_k2k5hz.webp",
    category: "Sports",
    design: "design1",
    yes: "Yes",
    no: "No",
    rewards: "60",
    coords: [38.9072, -77.0369],
    date: "2026-01-12"
  },
  {
    id: 13,
    question: "Largest Company end of June?",
    options: [
      { label: "NVIDIA", percent: "69%" },
      { label: "Alphabet", percent: "13%" },
      { label: "Apple", percent: "10%" },
      { label: "Microsoft", percent: "7%" }
    ],
    volume: "$324k",
    category: "Finance",
    rewards: "30",
    design: "design1",
    yes: "Yes",
    no: "No",
    img: "https://res.cloudinary.com/dqtdd1frp/image/upload/v1762934317/largest-company-eoy-KS99l6lbxfCc_ctripx.webp",
    coords: [37.7749, -122.4194],
    date: "2026-01-15"
  },
  {
    id: 14,
    question: "Will Dow Jones (DJI) finish week of January 12 above___?",
    options: [
      { label: "42,000", percent: "100%" },
      { label: "42,500", percent: "100%" },
      { label: "43,000", percent: "100%" },
      { label: "43,500", percent: "100%" }
    ],
    volume: "$32k",
    img: "https://res.cloudinary.com/dqtdd1frp/image/upload/v1763014805/dow-30-5c688059b4_hpdbqy.webp",
    category: "Sports",
    design: "design1",
    yes: "Yes",
    no: "No",
    rewards: "480",
    coords: [38.9072, -77.0369],
    date: "2026-01-12"
  },
  {
    id: 15,
    question: "How high will 10-year Treasury yield go in 2026?",
    options: [
      { label: "4.6%", percent: "5%" },
      { label: "4.8%", percent: "3%" },
      { label: "5.0%", percent: "3%" },
      { label: "5.2%", percent: "3%" }
    ],
    volume: "$4m",
    category: "Finance",
    rewards: "50",
    design: "design1",
    yes: "Yes",
    no: "No",
    img: "https://res.cloudinary.com/dqtdd1frp/image/upload/v1763014916/how-high-will-10-year-treasury-yield-go-in-2025-nKj-Uvwxqu0s_gxr1ub.webp",
    coords: [37.7749, -122.4194],
    date: "2026-01-15"
  },
  {
    id: 16,
    question: "Lisa Cook out as Fed Governor by...?",
    options: [
      { label: "January 30", percent: "1%" },
      { label: "January 31", percent: "2%" }
    ],
    volume: "$10m",
    category: "Finance",
    rewards: "50",
    design: "design1",
    yes: "Yes",
    no: "No",
    img: "https://res.cloudinary.com/dqtdd1frp/image/upload/v1763016883/lisa-cook-out-as-fed-governor-by-september-30-i78CFTbxC35g_wfaojr.webp",
    coords: [37.7749, -122.4194],
    date: "2026-01-31"
  }
];


const CustomOption = (props) => (
  <components.Option {...props}>
    <div style={{ display: "flex", alignItems: "center" }}>
      <img
        src={new URL(props.data.image, import.meta.url)}
        alt={props.data.label}
        style={{ width: 20, height: 20, marginRight: 10 }}
      />
      <span>{props.data.label}</span>
      <span className='minValue'>{props.data.minValue}</span>
    </div>
  </components.Option>
);

// ✅ helper function (top of file, after imports)

function formatVolume(num) {
  if (!num || num <= 0) return "$0";
  if (num >= 1_000_000) return `$${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `$${Math.round(num / 1_000)}K`;
  return `$${Math.round(num)}`;
}


function parsePercent(value) {
  if (!value) return 0;
  if (value.includes("<")) return 0;
  return parseFloat(value.replace("%", ""));
}

function getChanceData(market) {
  const yesPercent = parsePercent(market.options?.[0]?.percent);
  const noPercent = parsePercent(market.options?.[1]?.percent);

  if (yesPercent > noPercent) {
    return {
      chance: yesPercent,
      side: "yes",
    };
  }

  if (noPercent > yesPercent) {
    return {
      chance: noPercent,
      side: "no",
    };
  }

  return {
    chance: 50,
    side: "neutral",
  };
}



const Trending = () => {
  // const [tabActive, setTabActive] = useState(6)
  // const [tabActive2, setTabActive2] = useState(1)
  const [hoveredBtn, setHoveredBtn] = useState(null);
  const [yesCard, setYesCard] = useState(false)
  const [activeCard, setActiveCard] = useState({ cardId: null, type: null });
  const [noCard, setNoCard] = useState(false)
  const navigate = useNavigate();

  const [amount, setAmount] = useState(0);
  console.log(amount, 'amount==')
  const [values, setValues] = React.useState([0]);
  console.log(values, 'values==')

  const [markets, setMarkets] = useState([])
  const [loading, setLoading] = useState(true)
  console.log(markets, "====Culture market=====")


  useEffect(() => {
    const fetchculture = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/culture");

        const uniqueMap = new Map();

        response.data.data.forEach((item) => {
          if (!item.question) return;

          const key = `${item.question.trim().toLowerCase()}-${item.category?.toLowerCase()}`;

          if (!uniqueMap.has(key)) {
            uniqueMap.set(key, item);
          }
        });

        // const filtered = response.data.data.filter(
        //   item => item.category?.toLowerCase() === "culture"
        // );
        // const cultureOnly = [...uniqueMap.values()].filter(
        //   item => item.category?.toLowerCase() === "culture"
        // );

        setMarkets([...uniqueMap.values()]);


        // setMarkets([...uniqueMap.values()]);
        // setMarkets(filtered);
      } catch (error) {
        console.log("error fetch culture data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchculture();
  }, []);




  const handleChange = (e) => {
    let val = e.target.value.replace(/[^0-9.]/g, "");

    let num = parseFloat(val);
    if (isNaN(num)) num = 0;

    if (num > 10) num = 10;
    if (num < 0) num = 0;

    setAmount(num);
  }

  const reload = () => {
    window.location.reload();
  }
  const increment = (num) => {
    setAmount((prev) => prev + num);
  };

  return (
    <div className='main_page_wrp'>
      <Header />
      <div className='main_pages_common'>
        <div className='tab_main_wrp'>
          <ul className="nav mb-3" id="pills-tab" role="tablist">
            {TabContent.map((item, i) => {
              return (
                <li key={i} role="presentation">
                  <button
                    // className={`${tabActive == item.id ? "active" : ""} common_tabbtn`}
                    className={`${location.pathname === item.path ? 'active' : ''} common_tabbtn`}
                    id={`pills-${item.tabTitle}-tab`}
                    // data-bs-toggle="pill"
                    // data-bs-target={`#pills-${item.tabTitle}`}
                    type="button"
                    role="tab"
                    aria-controls={`pills-${item.tabTitle}`}
                    aria-selected="true"
                    // onClick={(e) => {
                    //   if (item.tabTitle === "Breaking") {
                    //     e.preventDefault();
                    //     navigate("/breaking");
                    //   }
                    //   if (item.tabTitle === "New") {
                    //     e.preventDefault();
                    //     navigate("/new");
                    //   }
                    //   if (item.tabTitle === "Crypto") {
                    //     e.preventDefault();
                    //     navigate("/crypto");
                    //   }
                    //   if (item.tabTitle === "Politics") {
                    //     e.preventDefault();
                    //     navigate("/politics");
                    //   }
                    //   if (item.tabTitle === "Trending") {
                    //     e.preventDefault();
                    //     navigate("/");
                    //   }
                    //   if (item.tabTitle === "Geopolitics") {
                    //     e.preventDefault();
                    //     navigate("/geopolitics");
                    //   }
                    //   if (item.tabTitle === "World") {
                    //     e.preventDefault();
                    //     navigate("/world");
                    //   }
                    //   if (item.tabTitle === "Tech") {
                    //     e.preventDefault();
                    //     navigate("/tech");
                    //   }
                    //   if (item.tabTitle === "Finance") {
                    //     e.preventDefault();
                    //     navigate("/finance");
                    //   }
                    //   if (item.tabTitle === "Culture") {
                    //     e.preventDefault();
                    //     navigate("/culture");
                    //   }
                    //   if (item.tabTitle === "Economy") {
                    //     e.preventDefault();
                    //     navigate("/economy");
                    //   }
                    //   if (item.tabTitle === "Elections") {
                    //     e.preventDefault();
                    //     navigate("/election");
                    //   }
                    //   if (item.tabTitle === "Mentions") {
                    //     e.preventDefault();
                    //     navigate("/mention");
                    //   }
                    //   if (item.tabTitle === "Earnings") {
                    //     e.preventDefault();
                    //     navigate("/earning");
                    //   }
                    //   if (item.tabTitle === "Sports") {
                    //     e.preventDefault();
                    //     navigate("/sport");
                    //   }
                    //   if (item.tabTitle === "Climate & Science") {
                    //     e.preventDefault();
                    //     navigate("/climate-science");
                    //   }
                    //   else {
                    //     setTabActive(item.id);
                    //   }
                    // }}

                    onClick={() => navigate(item.path)}
                  >
                    {item.tabTitle === "Trending" ? <HiOutlineTrendingUp /> : null}
                    {item.tabTitle}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="tab-content tabmain_cont" id="pills-tabContent">
            {
              TabContent.map((tabItem, i) => {
                return (

                  <div
                    key={i}
                    // className={`tab-pane inside_main_wrp fade ${tabActive == tabItem.id ? 'show active' : ''}`}
                    className={`tab-pane inside_main_wrp fade ${location.pathname === tabItem.path ? 'show active' : ''}`}
                    id={`pills-${tabItem.tabTitle}`} role="tabpanel"
                    aria-labelledby={`pills-${tabItem.tabTitle}-tab`}
                    tabIndex="0"
                  >

                    <div className='insideSearch_main'>
                      <div className='insideSearch_wrp'>
                        <div className='insSch_iput'>
                          <span><IoSearch /></span>
                          <input placeholder='Search' />
                        </div>
                        <span><VscSettings /></span>
                        <span><MdOutlineBookmarkBorder /></span>
                      </div>
                      <ul className="nav mb-3" id="pills-tab" role="tablist">
                        {
                          TabContent2.map((item, i) => {
                            return (
                              <li key={i}
                                // onClick={() => {
                                //   setTabActive2(item.id);
                                // }} 
                                role="presentation">
                                <button
                                  // className={`${tabActive2 == item.id ? 'active' : ''} common_tabbtn`}
                                  className={`${location.pathname === item.path ? 'active' : ''} common_tabbtn`}
                                  id={`pills-${item.tabTitle}-tab`}
                                  // data-bs-toggle="pill"
                                  // data-bs-target={`#pills-${item.tabTitle}`}
                                  type="button" role="tab" aria-controls={`pills-${item.tabTitle}`}
                                  aria-selected="true"
                                >
                                  {
                                    item.tabTitle == "Trending" ? <HiOutlineTrendingUp /> : null
                                  }
                                  {item.tabTitle}
                                </button>
                              </li>
                            )
                          })
                        }
                      </ul>
                    </div>

                    <div className='body_inside_content'>

                      <div className="card_row_main">
                        {loading ? (<div className="card_row_main">
                          {Array.from({ length: 12 }).map((_, i) => (
                            <div
                              key={i}
                              className="card_row_crd"
                              style={{
                                baseColor: "#808080",
                                highlightColor: "#F3F4F6",
                                borderRadius: "14px",
                                padding: "14px",

                              }}
                            >
                              {/* TOP ROW */}
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                  gap: "12px",
                                }}
                              >
                                {/* image + title */}
                                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                                  <Skeleton width={36} baseColor="#808080" highlightColor="#F3F4F6" height={36} borderRadius={6} />
                                  <Skeleton width={160} baseColor="#808080" highlightColor="#F3F4F6" height={16} />
                                </div>

                                {/* circular percentage */}
                                <Skeleton circle width={44} baseColor="#808080" highlightColor="#F3F4F6" height={44} />
                              </div>

                              {/* YES / NO */}
                              <div
                                style={{
                                  display: "flex",
                                  gap: "12px",
                                  marginTop: "18px",
                                }}
                              >
                                <Skeleton height={42} borderRadius={8} width="50%" baseColor="#808080" highlightColor="#F3F4F6" />
                                <Skeleton height={42} borderRadius={8} width="50%" baseColor="#808080" highlightColor="#F3F4F6" />
                              </div>

                              {/* BOTTOM */}
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                  marginTop: "14px",
                                }}
                              >
                                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                                  <Skeleton width={60} height={14} baseColor="#808080"
                                    highlightColor="#F3F4F6" />
                                  <Skeleton width={16} height={16} baseColor="#808080"
                                    highlightColor="#F3F4F6" />
                                </div>

                                <div style={{ display: "flex", gap: "14px" }}>
                                  <Skeleton width={24} height={18} baseColor="#808080"
                                    highlightColor="#F3F4F6" />
                                  <Skeleton width={18} height={18} baseColor="#808080"
                                    highlightColor="#F3F4F6" />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        )
                          : markets && markets.length > 0 ? (markets.map((market) => {
                            return (
                              <div key={market.id} className="card_row_crd card_row_crd3">
                                <div className="card3_img">


                                  <img src={market.img} alt="" />
                                  <h1>
                                    {market.question
                                      ? market.question.length > 20
                                        ? market.question.substring(0, 20) + "..."
                                        : market.question
                                      : "Default Question"}
                                  </h1>
                                  {/* <div className="barOverflow" >
                      
                     {(() => {
                       if (!market.options) return null;
                       const maxOption = market.options.reduce((prev, curr) => {
                         const prevPercent = prev.percent.includes("<") ? 0 : parseFloat(prev.percent.replace("%", ""));
                         const currPercent = curr.percent.includes("<") ? 0 : parseFloat(curr.percent.replace("%", ""));
                         return currPercent > prevPercent ? curr : prev;
                       }, { percent: "0%" });
                   
                       const barClass = maxOption.label === "Yes" ? "bar" : "bar-no";
                   
                       return (
                         <>
                           <div className={barClass}></div>
                           <span className="bar_perc">{maxOption.percent}</span>
                            
                         </>
                       );
                     })()}
                     
                   </div> */}


                                  {/* <span className="bar_text">chance</span> */}
                                  {/* <div className="barOverflow">
                                   
                                    <div className={`barArc ${market.chanceSide}`}></div>

                                   
                                    <div
                                      className="barMask"
                                      style={{
                                        transform: `rotate(${(100 - market.chance) * 1.8}deg)`
                                      }}
                                    ></div>

                                   
                                    <div className="barCenter">
                                      <span>{market.chance}%</span>
                                      <small>chance</small>
                                    </div>
                                  </div> */}

                                  {(() => {
                                    const { chance, side } = getChanceData(market);

                                    const R = 28;
                                    const C = Math.PI * R; // half circle length
                                    const dash = (chance / 100) * C;

                                    return (
                                      <div className="chanceWrap">
                                        <svg viewBox="0 0 70 40" className="chanceSvg">
                                          {/* base arc */}
                                          <path
                                            d="M6 34 A28 28 0 0 1 62 34"
                                            className="chanceBase"
                                          />

                                          {/* filled arc */}
                                          <path
                                            d="M6 34 A28 28 0 0 1 62 34"
                                            className={`chanceFill ${side}`}
                                            style={{
                                              strokeDasharray: `${dash} ${C}`,
                                            }}
                                          />
                                        </svg>

                                        {/* CENTER TEXT */}
                                        <div className="chanceText">
                                          <span className="chanceValue">{chance}%</span>
                                          <span className="chanceWord">chance</span>
                                        </div>
                                      </div>
                                    );
                                  })()}






                                </div>
                                <div className="card3_contnYes">
                                  <button
                                    className="card3_Yesbtn"
                                    onMouseEnter={() => setHoveredBtn(`${market.id}-yes`)}
                                    onMouseLeave={() => setHoveredBtn(null)}
                                    onClick={() => setActiveCard({ cardId: market.id, type: "yes" })}
                                  >
                                    {hoveredBtn === `${market.id}-yes`
                                      ? market.options?.[0]?.percent || "0%"
                                      : "Yes"}
                                  </button>
                                  <button
                                    className="card3_Nobtn"
                                    onMouseEnter={() => setHoveredBtn(`${market.id}-no`)}
                                    onMouseLeave={() => setHoveredBtn(null)}
                                    onClick={() => setActiveCard({ cardId: market.id, type: "no" })}
                                  >
                                    {hoveredBtn === `${market.id}-no`
                                      ? market.options?.[1]?.percent || "0%"
                                      : "No"}
                                  </button>
                                </div>
                                <div className="card3_bottom">
                                  <div className="card3_bottom_lft">
                                    {/* <span>
                     {market.volume
                       ? `$${market.volume >= 1_000_000
                           ? (market.volume / 1_000_000).toFixed(0) + "m"
                           : (market.volume / 1_000).toFixed(0) + "k"}`
                       : "$32m"} Vol.
                   </span> */}

                                    <span>{formatVolume(market.volume)} Vol.</span>

                                    <span>
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="12"
                                        height="12"
                                        viewBox="0 0 12 12"
                                      >
                                        <title>repeat-3</title>
                                        <g
                                          fill="none"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          strokeWidth="1.5"
                                          stroke="currentColor"
                                        >
                                          <polyline points="9.25 4.75 11.25 2.75 9.25 .75"></polyline>
                                          <path d="m11,2.75H3.25c-1.105,0-2,.895-2,2v.5"></path>
                                          <polyline points="2.75 7.25 .75 9.25 2.75 11.25"></polyline>
                                          <path d="m1,9.25h7.75c1.105,0,2-.895,2-2v-.5"></path>
                                        </g>
                                      </svg>
                                      {` `}  daily
                                    </span>
                                  </div>
                                  <div className="card3_bottom_rgt">
                                    <span>
                                      <ImGift />
                                    </span>
                                    <span>
                                      <GoBookmark />
                                    </span>
                                  </div>
                                </div>

                                {activeCard.cardId === market.id && (
                                  <div className={`yesNoCrd active`}>
                                    <div className="yesNoCrd_img">
                                      <img src={market.img} alt="" />
                                      <h1>{market.question}</h1>
                                      <span onClick={() => {
                                        setActiveCard({ cardId: null, type: null });
                                        setAmount(0)
                                      }}>
                                        <IoClose />
                                      </span>
                                    </div>

                                    <div className="yesNoCrd_inputWrp">
                                      <div className="yesNoCrd_input">
                                        <input
                                          type="text"
                                          value={`$${amount}`}
                                          onChange={handleChange}
                                        />
                                        <span onClick={() => increment(1)}>+1</span>
                                        <span onClick={() => increment(10)}>+10</span>
                                      </div>

                                      <Range
                                        label="Select your value"
                                        step={0.1}
                                        min={0}
                                        max={10}
                                        values={values}
                                        onChange={(vals) => {
                                          setValues(vals);
                                          setAmount(vals[0]);
                                        }}
                                        renderTrack={({ props, children }) => (
                                          <div
                                            {...props}
                                            style={{
                                              ...props.style,
                                              height: "5px",
                                              borderRadius: "10px",
                                              width: "100%",
                                              background: `linear-gradient(89deg, rgb(90, 176, 255) -0.86%, rgb(221, 87, 255) ${values[0] * 10}%, #80888d ${values[0] * 10}%)`,
                                            }}
                                          >
                                            {children}
                                          </div>
                                        )}
                                        renderThumb={({ props }) => (
                                          <div
                                            {...props}
                                            key={props.key}
                                            style={{
                                              ...props.style,
                                              height: "18px",
                                              width: "18px",
                                              borderRadius: "50%",
                                              backgroundColor: "#ffffff",
                                            }}
                                            className="range_thumb"
                                          >
                                            <span><GiHamburgerMenu /></span>
                                          </div>
                                        )}
                                      />

                                    </div>


                                    {activeCard.type === "yes" ? (
                                      <button className="yesNoCrd_btn yesCrd_btn" data-bs-target="#depositModal"
                                        data-bs-toggle="modal" >
                                        <span className="buy_yes"  >Deposit</span>
                                      </button>
                                    ) : (
                                      <button className="yesNoCrd_btn noCrd_btn" data-bs-target="#depositModal"
                                        data-bs-toggle="modal" >
                                        <span className="buy_yes" >Deposit</span>
                                      </button>
                                    )}
                                  </div>
                                )}

                              </div>
                            );

                          })) : (
                            // <div>No markets available</div>
                            <div className="noDataImg">
                              <img src={noDataFound} alt="No markets available" />
                            </div>
                          )}

                      </div>
                      {/* </div>
                                             )
                                           })
                                         }      */}
                    </div>
                  </div>
                )
              })
            }
          </div>
        </div>

        <div
          className="modal fade"
          id="depositModal"
          tabIndex="-1"
          aria-labelledby="depositModalLabel"
        // aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content text-center colorr">
              <button
                class="close-btn"
                data-bs-dismiss="modal"
              >
                &times;
              </button>
              <h5 className="modal-title mb-1 text-white" id="depositModalLabel">
                Deposit
              </h5>
              <p className="text-white">BLF CLUB Balance : $0.00</p>

              <hr className="hrdesign" />

              {/* Crypto Transfer */}
              <div className="deposit-container d-flex justify-content-between align-items-center" data-bs-toggle="modal"
                data-bs-target="#exampleModal"
                data-bs-dismiss="modal">
                <div className="d-flex align-items-center">
                  <img height={50} src={Transfer} alt="transfer" />
                  <div className="d-flex flex-column align-items-start ms-2">
                    <h6 className="text-white">Transfer Crypto</h6>
                    <p className="text-white mb-0">No Limit · Instant</p>
                  </div>
                </div>
                <img height={20} src={Cryptocoinlogos} alt="crypto logo" />
              </div>

              {/* Deposit with Card */}
              <div
                className="deposit-container mt-2 d-flex justify-content-between align-items-center"
                data-bs-toggle="modal"
                data-bs-target="#depositModal2"
                data-bs-dismiss="modal"
                style={{ cursor: "pointer" }}
              >

                <div className="d-flex align-items-center">
                  <img height={50} src={Cardicon} alt="card" />
                  <div className="d-flex flex-column align-items-start ms-2">
                    <h6 className="text-white">Deposit with Card</h6>
                    <p className="text-white mb-0">$50,000 limit · 5 min</p>
                  </div>
                </div>
                <img height={20} src={VISACardlogos} alt="visa logo" />
              </div>

              {/* Deposit with Paypal */}
              <div className="deposit-container mt-2 d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center">
                  <img height={50} src={Paypalicon} alt="paypal" />
                  <div className="d-flex flex-column align-items-start ms-2">
                    <h6 className="text-white">Deposit with PayPal</h6>
                    <p className="text-white mb-0">$10,000 limit · 5 min</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Second Modal */}
        <div
          className="modal fade"
          id="depositModal2"
          tabIndex="-1"
          aria-labelledby="depositModal2Label"
        // aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content text-center colorr">
              <button
                onClick={reload}
                class="close-btn"
                data-bs-dismiss="modal"
              >
                &times;
              </button>
              <h5 className="modal-title mb-1 text-white" id="depositModal2Label">
                Deposit
              </h5>
              <p className="text-white">BLF CLUB Balance : $0.00</p>
              <hr className="hrdesign" />

              <div className="d-flex justify-content-center mt-5">
                <h4 className="text-white">EUR</h4>
                <i className="fa-solid fa-chevron-down text-white m-2"></i>
              </div>

              <div className="d-flex justify-content-center p-5">
                <h2 className="text-white">€ 435.00</h2>
              </div>

              <div className="wallet-icons text-white">
                <div className="wallet-icon">€ 90</div>
                <div className="wallet-icon">€ 435</div>
                <div className="wallet-icon">€ 870</div>
              </div>

              <div className="deposit-container mt-2 d-flex justify-content-between align-items-center">
                <div className="d-flex flex-column align-items-start">
                  <h6 className="text-white">Provider</h6>
                  <p className="text-white mb-0">Auto-picked for you</p>
                </div>
                <div>
                  <img height={20} src={VISACardlogos} alt="visa" />
                  <i className="fa-solid fa-chevron-right text-white m-2"></i>
                </div>
              </div>

              <button className="btn btn-primary w-100 mt-4">Continue</button>
            </div>
          </div>
        </div>


        <div class="modal transferPopup fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
          <div class="modal-dialog  modal-dialog-centered">
            <div class="modal-content">
              <div class="modal-header modal_header">
                <IoIosArrowBack className='modalarrow' />
                <div className='modal_headercnt'>
                  <h4>Transfer Crypto</h4>
                  <span>BLF CLUB Balance: $0.00</span>
                </div>
                <button type="button" className='modalclose' data-bs-dismiss="modal" aria-label="Close" onClick={reload}><IoClose /></button>
              </div>
              <div class="modal-body modal_body">
                <div className='mdl_slct_wrp'>
                  <div className='mdl_slct'>
                    <label>Supported token</label>
                    <Select components={{ Option: CustomOption }} placeholder={'Select'} options={Supportedtoken} />
                  </div>
                  <div className='mdl_slct'>
                    <label>Supported chain <span>Min $20 <TbAlertCircleFilled /></span></label>
                    <Select components={{ Option: CustomOption }} placeholder={'Select'} options={Supportedchain} />
                  </div>
                </div>

                <div className='qr_code_modal'>
                  <img src={new URL("../../assets/image/qr_code.jpg", import.meta.url)} />
                </div>

                <div className='deposit_add_wrp'>
                  <div className='deposit_add_label'>
                    <h1>Your deposit address <span><TbAlertCircleFilled /></span></h1>
                    <Link>Terms apply</Link>
                  </div>
                  <div className='deposit_cpy_wrp'>
                    <div className='deposit_cpy_text'>
                      bc1q4pw6m8t5uk8nj5w7t4j3dz0vjv47ckwkrwran6
                    </div>
                    <div className='deposit_cpyicon'>
                      <h4><span><RxCopy /></span> Copy address</h4>
                    </div>
                  </div>
                </div>

                {/* <div className={`price_det_wrp ${modalDropDown ? 'active' : ''}`}> */}
                <div className="price_det_wrp active">
                  <div className='price_detitem' onClick={() => {
                    // setModalDropDown(!modalDropDown)
                  }}>
                    <span><AiFillDollarCircle /></span> <p>{`Price impact:  < 0.25%`}</p>
                  </div>

                </div>

              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Trending