import React, { useState } from 'react'
import './trending.css'
import Header from '../../components/Header/Header'
import { TabContent, TabContent2 } from './data'
import { HiOutlineTrendingUp } from "react-icons/hi";
import { VscSettings } from "react-icons/vsc";
import { FaRegBookmark } from "react-icons/fa6";

import { Modal } from 'bootstrap';
import { useNavigate } from "react-router-dom";

import { MdOutlineBookmarkBorder } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { Link } from 'react-router-dom';
import Flashicon from "../../assets/Flashicon.png"
import Transfer from "../../assets/Flashicon.png"
import Cardicon from "../../assets/Cardicon.png"
import VISACardlogos from "../../assets/VISACardlogos.png"
import Paypalicon from "../../assets/Paypalicon.png"


import Cryptocoinlogos from "../../assets/Cryptocoinlogos.png"


import { ImGift } from "react-icons/im";
import { IoClose } from "react-icons/io5";
import { Range } from "react-range";
import { GiHamburgerMenu } from "react-icons/gi"
import { GoBookmark } from "react-icons/go";


const marketsAll = [
  {
    id: 1,
    question: "What price will Bitcoin hit in November?",
    options: [
      { label: "↑ 200,000", percent: "<1%" },
      { label: "↑ 150,000", percent: "1%" }
    ],
    volume: "$32m",
    img: 'https://res.cloudinary.com/dqtdd1frp/image/upload/v1762935470/BTCfullsize_lyyu9v.webp',
    category: "Politics",
    design: "design1",
     yes:'Yes',
    no:'No',
    rewards:'700',
    coords: [38.9072, -77.0369],
    date: "2025-11-12"
  },
  {
    id: 2,
    question: "Bitcoin price on November 12?",
    options: [
      { label: "<94,000", percent: "<1%" },
      { label: "94,000-96,000", percent: "<1%" },
      { label: "96,000-98,000", percent: "<1%" },
      { label: "98,000-100,000", percent: "1%" },
      { label: "100,000-102,000", percent: "15%" },
      { label: "104,000-106,000", percent: "69%" }
    ],
    volume: "$5m",
    rewards:'1260',
    yes:'Yes',
    no:'No',
    design: "design1",
    img: 'https://res.cloudinary.com/dqtdd1frp/image/upload/v1762935470/BTCfullsize_lyyu9v.webp',
    category: "Politics",
    coords: [38.9072, -77.0369],
    date: "2025-11-12"
  },
  {
    id: 3,
    question: "What price will Ethereum hit in November?",
    options: [
      { label: "↑ 7,000", percent: "<1%" },
      { label: "↑ 5,600", percent: "1%" },
      { label: "↑ 5,400", percent: "1%" },
      { label: "↑ 5,200", percent: "2%" },
    ],
     rewards:'830',
     design: "design1",
      yes:'Yes',
    no:'No',
    img: 'https://res.cloudinary.com/dqtdd1frp/image/upload/v1762956910/ETHfullsize_cdsdrp.webp',
    volume: "$75m",
    category: "Politics",
    coords: [39.0997, -94.5786],
    date: "2026-02-02"
  },
  {
    id: 4,
    question: "Ethereum above ___ on November 12?",
    options: [
      { label: "2,900", percent: "100%" },
      { label: "3000", percent: "100%" },
      { label: "3100", percent: "100%" },
      { label: "3200", percent: "100%" },
      { label: "3300", percent: "100%" }
    ],
    volume: "$524m",
    category: "Sports",
     yes:'Yes',
    no:'No',
     rewards:'30',
     design: "design1",
    img: 'https://res.cloudinary.com/dqtdd1frp/image/upload/v1762956910/ETHfullsize_cdsdrp.webp',
    coords: [39.0997, -94.5786],
    date: "2026-02-02"
  },
  {
    id: 5,
    question: "Monad airdrop by...?",
    options: [
      { label: "November 15", percent: "<1%" },
      { label: "November 20", percent: "<1%" },
      { label: "November 25", percent: "99%" },
      { label: "November 30", percent: "99%" },
    ],
    volume: "$524m",
    category: "Sports",
     yes:'Yes',
    no:'No',
     rewards:'30',
     design: "design1",
    img: 'https://res.cloudinary.com/dqtdd1frp/image/upload/v1762957233/monad-market-cap-fdv-one-day-after-launch-x1c2OPi_BSut_xekzmd.webp',
    coords: [39.0997, -94.5786],
    date: "2026-02-02"
  },
  {
    id: 6,
    question: "Lighter market cap (FDV) one day after launch?",
    options: [
      { label: ">$2B", percent: "83%" },
      { label: ">$3B", percent: "71%" },
      { label: ">$4B", percent: "5q%" },
      { label: ">$6B", percent: "22%" },
    ],
    volume: "$524m",
    category: "Sports",
     yes:'Yes',
    no:'No',
     rewards:'30',
     design: "design1",
    img: 'https://res.cloudinary.com/dqtdd1frp/image/upload/v1762957259/lighter-market-cap-fdv-one-day-after-launch-RYYJzkspbftO_uabcj4.webp',
    coords: [39.0997, -94.5786],
    date: "2026-02-02"
  },
  {
    id: 7,
    question: "Bitcoin above ___ on November 13?",
    options: [
      { label: "90,000", percent: "100%" },
      { label: "92,000", percent: "100%" },
      { label: "94,000", percent: "100%" },
      { label: "96,000", percent: "100%" },
    ],
    volume: "$524m",
    category: "Sports",
     yes:'Yes',
    no:'No',
     rewards:'30',
     design: "design1",
    img: 'https://res.cloudinary.com/dqtdd1frp/image/upload/v1762935470/BTCfullsize_lyyu9v.webp',
    coords: [39.0997, -94.5786],
    date: "2026-02-02"
  },
  {
    id: 8,
    question: "Monad market cap (FDV) one day after launch?",
    options: [
      { label: ">$2B", percent: "96%" },
      { label: ">$3B", percent: "83%" },
      { label: ">$4B", percent: "54%" },
      { label: ">$5B", percent: "36%" },
    ],
    volume: "$524m",
    category: "Sports",
     yes:'Yes',
    no:'No',
     rewards:'30',
     design: "design1",
    img: 'https://res.cloudinary.com/dqtdd1frp/image/upload/v1762935470/BTCfullsize_lyyu9v.webp',
    coords: [39.0997, -94.5786],
    date: "2026-02-02"
  },
 
   
];

const Trending = () => {
  const [tabActive, setTabActive] = useState(1)
  const [tabActive2, setTabActive2] = useState(1)
    const [hoveredBtn, setHoveredBtn] = useState(null);
    const [yesCard, setYesCard] = useState(false)
    const [activeCard, setActiveCard] = useState({ cardId: null, type: null });
  const [noCard, setNoCard] = useState(false)
    const navigate = useNavigate();

   const [amount, setAmount] = useState(0); 
   console.log(amount,'amount==')
     const [values, setValues] = React.useState([0]);
     console.log(values,'values==')

const handleChange = (e) => {
  let val = e.target.value.replace(/[^0-9.]/g, ""); 

  let num = parseFloat(val);
  if (isNaN(num)) num = 0;

  if (num > 10) num = 10;
  if (num < 0) num = 0;

  setAmount(num);
};

const handleCloseModal = () => {
  const modalEl = document.getElementById("depositModal");
  const modalInstance = Modal.getInstance(modalEl);

  if (modalInstance) {
    modalInstance.hide();
  }

  setTimeout(() => {
    document.querySelectorAll(".modal-backdrop").forEach((b) => b.remove());

    document.body.classList.remove("modal-open");
    document.body.style.removeProperty("overflow");
    document.body.style.removeProperty("padding-right");
  }, 300);
};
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
          className={`${tabActive == item.id ? "active" : ""} common_tabbtn`}
          id={`pills-${item.tabTitle}-tab`}
          data-bs-toggle="pill"
          data-bs-target={`#pills-${item.tabTitle}`}
          type="button"
          role="tab"
          aria-controls={`pills-${item.tabTitle}`}
          aria-selected="true"
          onClick={(e) => {
            if (item.tabTitle === "New") {
              e.preventDefault(); 
              navigate("/new");  
            }
            if (item.tabTitle === "Trending") {
              e.preventDefault(); 
              navigate("/");  
            }
            else {
              setTabActive(item.id); 
            }
          }}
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
                    className={`tab-pane inside_main_wrp fade ${tabActive == tabItem.id ? 'show active' : ''}`}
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
                                onClick={() => {
                                  setTabActive2(item.id);
                                }} role="presentation">
                                <button
                                  className={`${tabActive2 == item.id ? 'active' : ''} common_tabbtn`}
                                  id={`pills-${item.tabTitle}-tab`}
                                  data-bs-toggle="pill"
                                  data-bs-target={`#pills-${item.tabTitle}`}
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
                      {/* {
                        TabContent2.map((tabItem, i) => {
                          return (
                            <div
                              key={i}
                              className={`tab-pane fade ${tabActive2 == tabItem.id ? 'show active' : ''}`}
                              id={`pills-${tabItem.tabTitle}`} role="tabpanel"
                              aria-labelledby={`pills-${tabItem.tabTitle}-tab`}
                              tabIndex="0"
                            > */}
                    <div className="card_row_main">
      {marketsAll.map((market) => {
        switch (market.design) {
          case "design1":
            return (
             <div key={market.id} className="card_row_crd">
  <div className="card1_img">
    <img src={market.img} alt="" />
    <h1>{market.question}</h1>
  </div>

 <div className="card1_contn_wrp">
  {market.options.map((opt) => {
    const yesId = `${market.id}-${opt.label}-yes`;
    const noId = `${market.id}-${opt.label}-no`;

    const optPercent = opt.percent.includes("<") ? 0 : parseFloat(opt.percent);
    const complementaryPercent = 100 - optPercent;

    return (
      <div key={opt.label} className="card1_contn">
        <Link>{opt.label}</Link>
        <div className="card1_contnYes">
          <span>{opt.percent}</span>

          <button
            className="card1_Yesbtn"
            onMouseEnter={() => setHoveredBtn(yesId)}
            onMouseLeave={() => setHoveredBtn(null)}
            onClick={() => setActiveCard({ cardId: market.id, type: "yes" })}
          >
            {hoveredBtn === yesId
              ? optPercent > 1
                ? `${optPercent}%`
                : "<1%"
              : market.yes}
          </button>

          <button
            className="card1_Nobtn"
            onMouseEnter={() => setHoveredBtn(noId)}
            onMouseLeave={() => setHoveredBtn(null)}
            onClick={() => setActiveCard({ cardId: market.id, type: "no" })}
          >
            {hoveredBtn === noId
              ? complementaryPercent > 1
                ? `${complementaryPercent}%`
                : "100%"
              : market.no}
          </button>
        </div>
      </div>
    );
  })}
</div>
 <div className="card1_bottom">
    <div className="card1_bottom_lft">
      <span>{`${market.volume} Vol.`}</span>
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
        {` daily`}
      </span>
    </div>
    <div className="card1_bottom_rgt">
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
     <span onClick={() =>{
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
      <button className="yesNoCrd_btn yesCrd_btn"  data-bs-target="#depositModal"
          data-bs-toggle="modal" >
        <span className="buy_yes"  >Deposit</span>
      </button>
    ) : (
      <button className="yesNoCrd_btn noCrd_btn"  data-bs-target="#depositModal"
          data-bs-toggle="modal" >
        <span className="buy_yes" >Deposit</span>
      </button>
    )}
  </div>
)}



 
 
</div>

            );

          case "design2":
            return (
              <div key={market.id} className="card_row_crd card_row_crd2">
                <div className="card2_imgwrp">
                  <div className="card2_img">
                    <img
                      src={
                        "https://res.cloudinary.com/dqtdd1frp/image/upload/v1762944778/PHX_ovw5ga.webp"
                      }
                      alt=""
                    />
                    <span>{market.options[0]?.label}</span>
                  </div>
                  <h6>{market.options[0]?.percent}</h6>
                </div>
                <div className="card2_imgwrp">
                  <div className="card2_img">
                    <img
                      src={
                        "https://res.cloudinary.com/dqtdd1frp/image/upload/v1762944798/DAL_chag6z.webp"
                      }
                      alt=""
                    />
                    <span>{market.options[1]?.label}</span>
                  </div>
                  <h6>{market.options[1]?.percent}</h6>
                </div>

                <div className="card2_btnWrp">
                  <button className="card2_btn1"  onClick={() => setActiveCard({ cardId: market.id, type: "yes" })}>{market.options[0]?.label}</button>
                  <button className="card2_btn2"  onClick={() => setActiveCard({ cardId: market.id, type: "no" })}>{market.options[1]?.label}</button>
                </div>

                <div className="card2_bottom">
                  <div className="card2_bottom_lft">
                    <span>{`${market.volume} Vol.`}</span>
                    <span>{market.category}</span>
                  </div>
                  <div className="card2_bottom_rgt">
                    <span>
                      <GoBookmark />
                    </span>
                  </div>
                </div>

                {activeCard.cardId === market.id && (
  <div className={`yesNoCrd active`}>
    <div className="yesNoCrd_img">
      <img src={'https://res.cloudinary.com/dqtdd1frp/image/upload/v1762944778/PHX_ovw5ga.webp'} alt="" />
      <h1>{market.options[0]?.label}</h1>
      <span onClick={() =>{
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
    setAmount(parseFloat(vals[0].toFixed(1)));
  }}
  renderTrack={({ props, children }) => (
    <div
      {...props}
      style={{
        ...props.style,
        height: "5px",
        borderRadius: "10px",
        width: "100%",
        background: `linear-gradient(89deg, rgb(90, 176, 255) -0.86%, rgb(221, 87, 255) ${vals[0] * 10}%, #80888d ${vals[0] * 10}%)`,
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
      <button className="yesNoCrd_btn yesCrd_btn"  data-bs-target="#depositModal"
          data-bs-toggle="modal" >
        <span className="buy_yes">Deposit</span>
      </button>
    ) : (
      <button className="yesNoCrd_btn noCrd_btn"  data-bs-target="#depositModal"
          data-bs-toggle="modal" >
        <span className="buy_yes">Deposit</span>
      </button>
    )}
  </div>
)}
              </div>
            );

          case "design3":
            return (
              <div key={market.id} className="card_row_crd card_row_crd3">
                <div className="card3_img">
                  <img
                    src={
                      market.img ||
                      "https://res.cloudinary.com/dqtdd1frp/image/upload/v1762928251/whenwillpolitics_j4znog.webp"
                    }
                    alt=""
                  />
                  <h1>
                    {market.question
                      ? market.question.length > 20
                        ? market.question.substring(0, 20) + "..."
                        : market.question
                      : "Default Question"}
                  </h1>

                  <div className="barOverflow">
                    <div className="bar"></div>
                    <span className="bar_perc">{market.percentage}%</span>
                  </div>
                  <span className="bar_text">chance</span>
                </div>
                <div className="card3_contnYes">
                  <button className="card3_Yesbtn" onClick={() => setActiveCard({ cardId: market.id, type: "yes" })}>Yes</button>
                  <button className="card3_Nobtn" onClick={() => setActiveCard({ cardId: market.id, type: "no" })}>No</button>
                </div>

                <div className="card3_bottom">
                  <div className="card3_bottom_lft">
                    <span>{`$32m Vol.`}</span>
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
                      {` annual`}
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
      <span onClick={() =>{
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
      max={100}
      values={values}
      onChange={(values) => setValues(values)}
      renderTrack={({ props, children }) => (
        <div
          {...props}
          style={{
            ...props.style,
            height: "5px",
            borderRadius:'10px',
            width: "100%",
            background: `linear-gradient(89deg, rgb(90, 176, 255) -0.86%, rgb(221, 87, 255)  ${values[0]}%,#80888d ${values[0]}%)`,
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
            borderRadius:"50%",
            backgroundColor: "#ffffff",
          }}
          className='range_thumb'
        >
          <span><GiHamburgerMenu /></span>
        </div>
      )}
    />
    </div>

    {activeCard.type === "yes" ? (
      <button className="yesNoCrd_btn yesCrd_btn"  data-bs-target="#depositModal"
          data-bs-toggle="modal" >
        <span className="buy_yes">Deposit</span>
      </button>
    ) : (
      <button className="yesNoCrd_btn noCrd_btn"  data-bs-target="#depositModal"
          data-bs-toggle="modal" >
        <span className="buy_yes">Deposit</span>
      </button>
    )}
  </div>
)}
              </div>
            );

          case "design4":
            return (
              <div key={market.id} className="card_row_crd card_row_crd4">
                <div className="card1_img">
                  <img src={market.img} alt="" />
                  <h1>{market.question}</h1>
                </div>

                <div className="card1_contn_wrp">
                  {market.options.map((opt) => {
                    const yesId = `${market.id}-${opt.label}-yes`;
                    const noId = `${market.id}-${opt.label}-no`;

                    return (
                      <div key={opt.label} className="card1_contn">
                        <Link>{opt.label}</Link>
                        <div className="card1_contnYes">
                          <span>{opt.percent}</span>

                          <button
                            className="card1_Yesbtn"
                            onMouseEnter={() => setHoveredBtn(yesId)}
                            onMouseLeave={() => setHoveredBtn(null)}
                          >
                            {hoveredBtn === yesId ? opt.percent : market.yes}
                          </button>

                          <button
                            className="card1_Nobtn"
                            onMouseEnter={() => setHoveredBtn(noId)}
                            onMouseLeave={() => setHoveredBtn(null)}
                          >
                            {hoveredBtn === noId ? opt.percent : market.no}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="card1_bottom">
                  <div className="card1_bottom_lft">
                    <span>{`${market.volume} Vol.`}</span>
                  </div>
                  <div className="card1_bottom_rgt">
                    <span>
                      <ImGift />
                    </span>
                    <span>
                      <GoBookmark />
                    </span>
                  </div>
                </div>
              </div>
            );

          default:
            return null;
        }
      })}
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
                class="modal fade" id="depositModal" tabindex="-1" aria-labelledby="loginModalLabel" aria-hidden="true"
                >
                  <div className="modal-dialog modal-dialog-centered modal_polymarkethead">
                    <div className="modal-content text-center colorr">
                     
                      <h5 className="modal-title mb-1 text-white" id="loginModalLabel" >
                       Deposit
                      </h5>
           <p className="text-white text_polymarket">Polymarket Balance : $0.00</p>
             <span className='close_icon'  onClick={handleCloseModal}>
        <IoClose />
      </span>
                      <hr className="hrdesign"/>
                      <div class="deposit-container ">
                         <div className="d-flex align-items-center">
                          <img height={50}src={Transfer}></img>
                          <div className="d-flex flex-column align-items-start">
                            <h6 className="text-white mb-0 deposit_with_Paypal">Transfer Crypto </h6>
                            <p className=" mb-0 nolimt_instant">No Limit .Instant</p>
                          </div>
                         </div>
                         <div>
                          <img height={20}src={Cryptocoinlogos}></img>
                         </div>
                      </div>
                       <div class="deposit-container mt-1"
                  data-bs-target="#depositModal2"
                     data-bs-dismiss="modal"
                  data-bs-toggle="modal" >
                         <div className="d-flex align-items-center">
                          <img height={50}src={Cardicon}></img>
                          <div className="d-flex flex-column align-items-start">
                            <h6 className="text-white mb-0 deposit_with_Paypal">Deposit with card </h6>
                            <p className="mb-0 nolimt_instant">$50,000 limit .5 min</p>
                          </div>
                         </div>
                         <div>
                          <img height={20}src={VISACardlogos}></img>
                         </div>
                      </div>
                       <div class="deposit-container mt-1">
                         <div className="d-flex align-items-center">
                          <img height={50}src={Paypalicon}></img>
                          <div className="d-flex flex-column align-items-start">
                            <h6 className="text-white mb-0 deposit_with_Paypal">Deposit with Paypal </h6>
                            <p className=" mb-0 nolimt_instant">$10,000 limit .5 min</p>
                          </div>
                         </div>
                         {/* <div>
                          <img height={20}src={Cryptocoinlogos}></img>
                         </div> */}
                      </div>
                    </div>
                  </div>
                </div>
      </div>
    </div>
  )
}

export default Trending