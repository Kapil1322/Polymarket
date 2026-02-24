import React, { useState ,useEffect} from 'react'
import './breaking.css'
// import '../../style.css'
import Header from '../../components/Header/Header'
// import { TabContent, TabContent2 } from './data'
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
import Paypalicon from "../../assets/Paypalicon.png";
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
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import axios from 'axios';
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
const Breaking = () => {

      const [tabActive, setTabActive] = useState(2)
      const [tabActive2, setTabActive2] = useState(1)
        const navigate = useNavigate();
           const [amount, setAmount] = useState(0); 
           console.log(amount,'amount==')
             const [values, setValues] = React.useState([0]);
             console.log(values,'values==')
 const[markets,setMarkets] = useState([])
     console.log(markets,"=========================");

      useEffect(() => {
  const fetchMarkets = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/breaking"
      );
      console.log(response.data.data,"=============")
      setMarkets(response.data.data)
    } catch (error) {
      console.error("Error fetching markets", error);
    } finally {
      setLoading(false);
    }
  };

  fetchMarkets();
}, []);
    const handleChange = (e) => {
  let val = e.target.value.replace(/[^0-9.]/g, ""); 

  let num = parseFloat(val);
  if (isNaN(num)) num = 0;

  if (num > 10) num = 10;
  if (num < 0) num = 0;

  setAmount(num);
};
const reload =()=>{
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
          className={`${tabActive == item.id ? "active" : ""} common_tabbtn`}
          id={`pills-${item.tabTitle}-tab`}
          data-bs-toggle="pill"
          data-bs-target={`#pills-${item.tabTitle}`}
          type="button"
          role="tab"
          aria-controls={`pills-${item.tabTitle}`}
          aria-selected="true"
          onClick={(e) => {
            
              if (item.tabTitle === "Breaking") {
              e.preventDefault(); 
              navigate("/breaking");  
            } 
            if (item.tabTitle === "New") {
              e.preventDefault(); 
              navigate("/new");  
            } 
            if (item.tabTitle === "Trending") {
              e.preventDefault(); 
              navigate("/");  
            }
             if (item.tabTitle === "Finance") {
              e.preventDefault(); 
              navigate("/finance");  
            }
             if (item.tabTitle === "Politics") {
              e.preventDefault(); 
              navigate("/politics");  
            }
             if (item.tabTitle === "Culture") {
              e.preventDefault(); 
              navigate("/culture");  
            } 
             if (item.tabTitle === "Geopolitics") {
              e.preventDefault(); 
              navigate("/geopolitics");  
            }
            if (item.tabTitle === "World") {
              e.preventDefault(); 
              navigate("/world");  
            }
            if (item.tabTitle === "Tech") {
              e.preventDefault(); 
              navigate("/tech");  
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
                      {loading ?  (<div className="card_row_main">
    {Array.from({ length: 12 }).map((_, i) => (
      <div
        key={i}
        className="card_row_crd"
        style={{
          baseColor:"#808080",
          highlightColor:"#F3F4F6",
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
            <Skeleton width={36}   baseColor="#808080" highlightColor="#F3F4F6"  height={36} borderRadius={6} />
            <Skeleton width={160} baseColor="#808080" highlightColor="#F3F4F6" height={16} />
          </div>

          {/* circular percentage */}
          <Skeleton circle width={44} baseColor="#808080" highlightColor="#F3F4F6" height={44}/>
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
          <Skeleton height={42} borderRadius={8} width="50%" baseColor="#808080" highlightColor="#F3F4F6"  />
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
            <Skeleton width={60} height={14}  baseColor="#808080"
  highlightColor="#F3F4F6"/>
            <Skeleton width={16} height={16}  baseColor="#808080"
  highlightColor="#F3F4F6"/>
          </div>

          <div style={{ display: "flex", gap: "14px" }}>
            <Skeleton width={24} height={18}  baseColor="#808080"
  highlightColor="#F3F4F6"/>
            <Skeleton width={18} height={18}  baseColor="#808080"
  highlightColor="#F3F4F6"/>
          </div>
        </div>
      </div>
    ))}
  </div>
) 
 :markets && markets.length > 0 ?( markets.map((market) => {
        // console.log(market.options,"---0-----=-=")
        // console.log(market.design,"=========design")
        // switch (market.design) {
        //   case "design1":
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
  <div className="barOverflow">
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
</div>


<span className="bar_text">chance</span>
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
<span>
  {market.volume
    ? `$${market.volume >= 1_000_000
        ? (market.volume / 1_000_000).toFixed(0) + "m"
        : (market.volume / 1_000).toFixed(0) + "k"}`
    : "$32m"} Vol.
</span>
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
                     {` `}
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
 {/* <div className="card1_contn_wrp">
  {market.options.map((opt) => {
    // const yesId = `${market.id}-${opt.label}-yes`;
    // const noId = `${market.id}-${opt.label}-no`;
  const yesId = 'Yes';
    const noId = `no`;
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
</div> */}
 {/* <div className="card1_bottom">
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
  </div> */}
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

        //    case "design2":
        //    return (
        //      <div key={market.id} className="card_row_crd card_row_crd2">
        //        <div className="card2_imgwrp">
        //          <div className="card2_img">
        //            <img
        //              src={
        //                "https://res.cloudinary.com/dqtdd1frp/image/upload/v1762944778/PHX_ovw5ga.webp"
        //              }
        //              alt=""
        //            />
        //            <span>{market.options[0]?.label}</span>
        //          </div>
        //          <h6>{market.options[0]?.percent}</h6>
        //        </div>
         
        //        <div className="card2_imgwrp">
        //          <div className="card2_img">
        //            <img
        //              src={
        //                "https://res.cloudinary.com/dqtdd1frp/image/upload/v1762944798/DAL_chag6z.webp"
        //              }
        //              alt=""
        //            />
        //            <span>{market.options[1]?.label}</span>
        //          </div>
        //          <h6>{market.options[1]?.percent}</h6>
        //        </div>
         
        //        <div className="card2_btnWrp">
        //          <button
        //            className="card2_btn1"
        //            onMouseEnter={() => setHoveredBtn(`${market.id}-yes`)}
        //            onMouseLeave={() => setHoveredBtn(null)}
        //            onClick={() => setActiveCard({ cardId: market.id, type: "yes" })}
        //          >
        //            {hoveredBtn === `${market.id}-yes`
        //              ? market.options[0]?.percent
        //                ? market.options[0].percent
        //                : "0%"
        //              : market.options[0]?.label}
        //          </button>
         
        //          <button
        //            className="card2_btn2"
        //            onMouseEnter={() => setHoveredBtn(`${market.id}-no`)}
        //            onMouseLeave={() => setHoveredBtn(null)}
        //            onClick={() => setActiveCard({ cardId: market.id, type: "no" })}
        //          >
        //            {hoveredBtn === `${market.id}-no`
        //              ? market.options[1]?.percent
        //                ? market.options[1].percent
        //                : "0%"
        //              : market.options[1]?.label}
        //          </button>
        //        </div>
         
        //        <div className="card2_bottom">
        //          <div className="card2_bottom_lft">
        //            <span>{`${market.volume} Vol.`}</span>
        //            <span>{market.category}</span>
        //          </div>
        //          <div className="card2_bottom_rgt">
        //            <span>
        //              <GoBookmark />
        //            </span>
        //          </div>
        //        </div>
         
        //        {activeCard.cardId === market.id && (
        //          <div className={`yesNoCrd active`}>
        //            <div className="yesNoCrd_img">
        //              <img
        //                src={
        //                  activeCard.type === "yes"
        //                    ? "https://res.cloudinary.com/dqtdd1frp/image/upload/v1762944778/PHX_ovw5ga.webp"
        //                    : "https://res.cloudinary.com/dqtdd1frp/image/upload/v1762944798/DAL_chag6z.webp"
        //                }
        //                alt=""
        //              />
        //              <h1>
        //                {activeCard.type === "yes"
        //                  ? market.options[0]?.label
        //                  : market.options[1]?.label}
        //              </h1>
        //              <span
        //                onClick={() => {
        //                  setActiveCard({ cardId: null, type: null });
        //                  setAmount(0);
        //                }}
        //              >
        //                <IoClose />
        //              </span>
        //            </div>
         
        //            <div className="yesNoCrd_inputWrp">
        //              <div className="yesNoCrd_input">
        //                <input
        //                  type="text"
        //                  value={`$${amount}`}
        //                  onChange={handleChange}
        //                />
        //                <span onClick={() => increment(1)}>+1</span>
        //                <span onClick={() => increment(10)}>+10</span>
        //              </div>
         
        //              <Range
        //                label="Select your value"
        //                step={0.1}
        //                min={0}
        //                max={10}
        //                values={values}
        //                onChange={(vals) => {
        //                  setValues(vals);
        //                  setAmount(parseFloat(vals[0].toFixed(1)));
        //                }}
        //                renderTrack={({ props, children }) => (
        //                  <div
        //                    {...props}
        //                    style={{
        //                      ...props.style,
        //                      height: "5px",
        //                      borderRadius: "10px",
        //                      width: "100%",
        //                      background: `linear-gradient(89deg, rgb(90, 176, 255) -0.86%, rgb(221, 87, 255) ${
        //                        values[0] * 10
        //                      }%, #80888d ${values[0] * 10}%)`,
        //                    }}
        //                  >
        //                    {children}
        //                  </div>
        //                )}
        //                renderThumb={({ props }) => (
        //                  <div
        //                    {...props}
        //                    key={props.key}
        //                    style={{
        //                      ...props.style,
        //                      height: "18px",
        //                      width: "18px",
        //                      borderRadius: "50%",
        //                      backgroundColor: "#ffffff",
        //                    }}
        //                    className="range_thumb"
        //                  >
        //                    <span>
        //                      <GiHamburgerMenu />
        //                    </span>
        //                  </div>
        //                )}
        //              />
        //            </div>
         
        //            {activeCard.type === "yes" ? (
        //              <button
        //                className="yesNoCrd_btn yesCrd_btn"
        //                data-bs-target="#depositModal"
        //                data-bs-toggle="modal"
        //              >
        //                <span className="buy_yes">Deposit</span>
        //              </button>
        //            ) : (
        //              <button
        //                className="yesNoCrd_btn noCrd_btn"
        //                data-bs-target="#depositModal"
        //                data-bs-toggle="modal"
        //              >
        //                <span className="buy_yes">Deposit</span>
        //              </button>
        //            )}
        //          </div>
        //        )}
        //      </div>
        //    );
        
          
        //            case "design3":
        //    return (
        //      <div key={market.id} className="card_row_crd card_row_crd3">
              //  <div className="card3_img">
              //    <img
              //      src={
              //        market.img
              //      }
              //      alt=""
              //    />
              //    <h1>
              //      {market.question
              //        ? market.question.length > 20
              //          ? market.question.substring(0, 20) + "..."
              //          : market.question
              //        : "Default Question"}
              //    </h1>
         
              //    <div className="barOverflow">
              //      <div className="bar"></div>
              //      <span className="bar_perc">{market.percentage}%</span>
              //    </div>
              //    <span className="bar_text">chance</span>
              //  </div>
         
              //  <div className="card3_contnYes">
              //    <button
              //      className="card3_Yesbtn"
              //      onMouseEnter={() => setHoveredBtn(`${market.id}-yes`)}
              //      onMouseLeave={() => setHoveredBtn(null)}
              //      onClick={() => setActiveCard({ cardId: market.id, type: "yes" })}
              //    >
              //      {hoveredBtn === `${market.id}-yes`
              //        ? market.percentage
              //          ? `${market.percentage}%`
              //          : "0%"
              //        : "Yes"}
              //    </button>
         
              //    <button
              //      className="card3_Nobtn"
              //      onMouseEnter={() => setHoveredBtn(`${market.id}-no`)}
              //      onMouseLeave={() => setHoveredBtn(null)}
              //      onClick={() => setActiveCard({ cardId: market.id, type: "no" })}
              //    >
              //      {hoveredBtn === `${market.id}-no`
              //        ? 100 - (market.percentage || 0) + "%"
              //        : "No"}
              //    </button>
              //  </div>
         
              //  <div className="card3_bottom">
              //    <div className="card3_bottom_lft">
              //      <span>{`${market.volume || "$32m"} Vol.`}</span>
              //      <span>
              //        <svg
              //          xmlns="http://www.w3.org/2000/svg"
              //          width="12"
              //          height="12"
              //          viewBox="0 0 12 12"
              //        >
              //          <title>repeat-3</title>
              //          <g
              //            fill="none"
              //            strokeLinecap="round"
              //            strokeLinejoin="round"
              //            strokeWidth="1.5"
              //            stroke="currentColor"
              //          >
              //            <polyline points="9.25 4.75 11.25 2.75 9.25 .75"></polyline>
              //            <path d="m11,2.75H3.25c-1.105,0-2,.895-2,2v.5"></path>
              //            <polyline points="2.75 7.25 .75 9.25 2.75 11.25"></polyline>
              //            <path d="m1,9.25h7.75c1.105,0,2-.895,2-2v-.5"></path>
              //          </g>
              //        </svg>
              //        {` annual`}
              //      </span>
              //    </div>
              //    <div className="card3_bottom_rgt">
              //      <span>
              //        <ImGift />
              //      </span>
              //      <span>
              //        <GoBookmark />
              //      </span>
              //    </div>
              //  </div>
         
              //  {activeCard.cardId === market.id && (
              //    <div className={`yesNoCrd active`}>
              //      <div className="yesNoCrd_img">
              //        <img src={market.img} alt="" />
              //        <h1>{market.question}</h1>
              //        <span
              //          onClick={() => {
              //            setActiveCard({ cardId: null, type: null });
              //            setAmount(0);
              //          }}
              //        >
              //          <IoClose />
              //        </span>
              //      </div>
         
              //      <div className="yesNoCrd_inputWrp">
              //        <div className="yesNoCrd_input">
              //          <input
              //            type="text"
              //            value={`$${amount}`}
              //            onChange={handleChange}
              //          />
              //          <span onClick={() => increment(1)}>+1</span>
              //          <span onClick={() => increment(10)}>+10</span>
              //        </div>
         
              //        <Range
              //          label="Select your value"
              //          step={0.1}
              //          min={0}
              //          max={10}
              //          values={values}
              //          onChange={(vals) => {
              //            setValues(vals);
              //            setAmount(vals[0]);
              //          }}
              //          renderTrack={({ props, children }) => (
              //            <div
              //              {...props}
              //              style={{
              //                ...props.style,
              //                height: "5px",
              //                borderRadius: "10px",
              //                width: "100%",
              //                background: `linear-gradient(89deg, rgb(90, 176, 255) -0.86%, rgb(221, 87, 255) ${
              //                  values[0] * 10
              //                }%, #80888d ${values[0] * 10}%)`,
              //              }}
              //            >
              //              {children}
              //            </div>
              //          )}
              //          renderThumb={({ props }) => (
              //            <div
              //              {...props}
              //              key={props.key}
              //              style={{
              //                ...props.style,
              //                height: "18px",
              //                width: "18px",
              //                borderRadius: "50%",
              //                backgroundColor: "#ffffff",
              //              }}
              //              className="range_thumb"
              //            >
              //              <span>
              //                <GiHamburgerMenu />
              //              </span>
              //            </div>
              //          )}
              //        />
              //      </div>
         
              //      {activeCard.type === "yes" ? (
              //        <button
              //          className="yesNoCrd_btn yesCrd_btn"
              //          data-bs-target="#depositModal"
              //          data-bs-toggle="modal"
              //        >
              //          <span className="buy_yes">Deposit</span>
              //        </button>
              //      ) : (
              //        <button
              //          className="yesNoCrd_btn noCrd_btn"
              //          data-bs-target="#depositModal"
              //          data-bs-toggle="modal"
              //        >
              //          <span className="buy_yes">Deposit</span>
              //        </button>
              //      )}
              //    </div>
              //  )}
        //  \    </div>
        //    );

        //   case "design4":
        //     return (
        //       <div key={market.id} className="card_row_crd card_row_crd4">
        //         <div className="card1_img">
        //           <img src={market.img} alt="" />
        //           <h1>{market.question}</h1>
        //         </div>

        //         <div className="card1_contn_wrp">
        //           {market.options.map((opt) => {
        //             const yesId = `${market.id}-${opt.label}-yes`;
        //             const noId = `${market.id}-${opt.label}-no`;

        //             return (
        //               <div key={opt.label} className="card1_contn">
        //                 <Link>{opt.label}</Link>
        //                 <div className="card1_contnYes">
        //                   <span>{opt.percent}</span>

        //                   <button
        //                     className="card1_Yesbtn"
        //                     onMouseEnter={() => setHoveredBtn(yesId)}
        //                     onMouseLeave={() => setHoveredBtn(null)}
        //                   >
        //                     {hoveredBtn === yesId ? opt.percent : market.yes}
        //                   </button>

        //                   <button
        //                     className="card1_Nobtn"
        //                     onMouseEnter={() => setHoveredBtn(noId)}
        //                     onMouseLeave={() => setHoveredBtn(null)}
        //                   >
        //                     {hoveredBtn === noId ? opt.percent : market.no}
        //                   </button>
        //                 </div>
        //               </div>
        //             );
        //           })}
        //         </div>

        //         <div className="card1_bottom">
        //           <div className="card1_bottom_lft">
        //             <span>{`${market.volume} Vol.`}</span>
        //           </div>
        //           <div className="card1_bottom_rgt">
        //             <span>
        //               <ImGift />
        //             </span>
        //             <span>
        //               <GoBookmark />
        //             </span>
        //           </div>
        //         </div>
        //       </div>
        //     );

        //   default:
        //     return null;
        // }
      })): (
  <div>No markets available</div>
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
      <div className="deposit-container d-flex justify-content-between align-items-center"  data-bs-toggle="modal"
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
<button type="button" className='modalclose'  data-bs-dismiss="modal" aria-label="Close" onClick={reload}><IoClose /></button>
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
<img src={new URL("../../assets/image/qr_code.jpg",import.meta.url)} />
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
                {/* <div className={`price_detitem`} style={{ display: modalDropDown ? 'flex' : 'none' }}>
<span><AiFillDollarCircle /></span> <p>{`Price impact:  < 0.25%`}</p>
</div>
<div className={`price_detitem`} style={{ display: modalDropDown ? 'flex' : 'none' }}>
<span><AiFillDollarCircle /></span> <p>{`Price impact:  < 0.25%`}</p>
</div>
<div className={`price_detitem`} style={{ display: modalDropDown ? 'flex' : 'none' }}>
<span><AiFillDollarCircle /></span> <p>{`Price impact:  < 0.25%`}</p>
</div> */}
</div>
 
            </div>
</div>
</div>
</div>

      </div>

    </div>
    
  )
}

export default Breaking