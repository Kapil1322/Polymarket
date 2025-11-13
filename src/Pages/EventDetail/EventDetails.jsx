import React, { useState } from 'react'
import './eventDetails.css'
import '../../style.css'
import Header from '../../components/Header/Header'
import { TabContent } from '../utils/tabData'
import { HiOutlineTrendingUp } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { FaLink } from "react-icons/fa6";
import { FaRegBookmark } from "react-icons/fa6";
import { LuLink } from "react-icons/lu";
import { LuTrophy } from "react-icons/lu";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

const EventDetails = () => {
    const [tabActive, setTabActive] = useState(1)
    const [tabActive2, setTabActive2] = useState(1)
    const navigate = useNavigate();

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
                                            if (item.tabTitle === "Crypto") {
                                                e.preventDefault();
                                                navigate("/crypto");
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
                                        <div className='event_insd_rowWrp'>

                                            <div className='evet_insd_lftcol'>
                                                <div className='evnt_hedr_top'>
                                                    <img src={"https://res.cloudinary.com/dqtdd1frp/image/upload/v1762928251/whenwillpolitics_j4znog.webp"} />
                                                    <h3>What day will the Government Shutdown end?</h3>
                                                    <div className='evnt_hedr_topicon'>
                                                        <span><LuLink /></span>
                                                        <span><FaRegBookmark /></span>
                                                    </div>
                                                </div>
                                                <div className='trophy_cnt'> <LuTrophy /> <span>$25,768,350 Vol.</span></div>
                                                <ul className='evnt_chrt_dta'>
                                                    <li>
                                                        <span>{'November 13 95.0%'}</span>
                                                    </li>
                                                    <li>
                                                        <span>{'November 14 3.1%'}</span>
                                                    </li>
                                                    <li>
                                                        <span>{'November 15 <1%'}</span>
                                                    </li>
                                                    <li>
                                                        <span>{'November 16 <1%'}</span>
                                                    </li>
                                                </ul>

                                                <div className='evnt_main_graph'>
                                                    <img src={new URL("../../assets/image/graph_main.webp",import.meta.url)} />
                                                </div>

                                                <div className='cmmn_tble_respon'>
                                                    <div className='cmmn_table'>
                                                        <div className='cmmn_tbl_thead'>
                                                            <div className='cmmn_tbl_th' style={{ width: '50%' }}>OUTCOME</div>
                                                            <div className='cmmn_tbl_th' style={{ width: '50%' }}>% CHANCE</div>
                                                        </div>
                                                        <div className='cmmn_tbl_body'>

                                                            <div className='cmmn_tbl_tr'>
                                                                <div style={{ width: '50%' }} className='cmmn_tbl_td'>
                                                                    <div className='cmmn_tbl_tdcnt'>
                                                                        <h5>November 12</h5>
                                                                        <span>$11,506,153 Vol.</span>
                                                                    </div>
                                                                </div>

                                                                <div style={{ width: '50%' }} className={`cmmn_tbl_td `}>
                                                                    <div className='cmmn_tbl_td_rgt'>
                                                                        <h4>{'<15%'}</h4>
                                                                        <div className='cmmn_tbl_td_rgtbtn'>
                                                                            <button>Sell Yes 93.7¢</button>
                                                                        <button>Sell No 100.7¢</button>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className='cmmn_tbl_tr'>
                                                                <div style={{ width: '50%' }} className='cmmn_tbl_td'>
                                                                    <div className='cmmn_tbl_tdcnt'>
                                                                        <h5>November 10</h5>
                                                                        <span>$11,506,100 Vol.</span>
                                                                    </div>
                                                                </div>

                                                                <div style={{ width: '50%' }} className={`cmmn_tbl_td `}>
                                                                    <div className='cmmn_tbl_td_rgt'>
                                                                        <h4>{'<30%'}</h4>
                                                                        <div className='cmmn_tbl_td_rgtbtn'>
                                                                            <button>Sell Yes 43.7¢</button>
                                                                        <button>Sell No 65.7¢</button>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className='cmmn_tbl_tr'>
                                                                <div style={{ width: '50%' }} className='cmmn_tbl_td'>
                                                                    <div className='cmmn_tbl_tdcnt'>
                                                                        <h5>November 08</h5>
                                                                        <span>$11,650,153 Vol.</span>
                                                                    </div>
                                                                </div>

                                                                <div style={{ width: '50%' }} className={`cmmn_tbl_td `}>
                                                                    <div className='cmmn_tbl_td_rgt'>
                                                                        <h4>{'<90%'}</h4>
                                                                        <div className='cmmn_tbl_td_rgtbtn'>
                                                                            <button>Sell Yes 90.7¢</button>
                                                                        <button>Sell No 50¢</button>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className='cmmn_tbl_tr'>
                                                                <div style={{ width: '50%' }} className='cmmn_tbl_td'>
                                                                    <div className='cmmn_tbl_tdcnt'>
                                                                        <h5>November 12</h5>
                                                                        <span>$11,506,153 Vol.</span>
                                                                    </div>
                                                                </div>

                                                                <div style={{ width: '50%' }} className={`cmmn_tbl_td `}>
                                                                    <div className='cmmn_tbl_td_rgt'>
                                                                        <h4>{'<45%'}</h4>
                                                                        <div className='cmmn_tbl_td_rgtbtn'>
                                                                            <button>Sell Yes 93.7¢</button>
                                                                        <button>Sell No 100.7¢</button>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className='cmmn_tbl_tr'>
                                                                <div style={{ width: '50%' }} className='cmmn_tbl_td'>
                                                                    <div className='cmmn_tbl_tdcnt'>
                                                                        <h5>November 12</h5>
                                                                        <span>$11,506,153 Vol.</span>
                                                                    </div>
                                                                </div>

                                                                <div style={{ width: '50%' }} className={`cmmn_tbl_td `}>
                                                                    <div className='cmmn_tbl_td_rgt'>
                                                                        <h4>{'<15%'}</h4>
                                                                        <div className='cmmn_tbl_td_rgtbtn'>
                                                                            <button>Sell Yes 93.7¢</button>
                                                                        <button>Sell No 100.7¢</button>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className='cmmn_tbl_tr'>
                                                                <div style={{ width: '50%' }} className='cmmn_tbl_td'>
                                                                    <div className='cmmn_tbl_tdcnt'>
                                                                        <h5>November 12</h5>
                                                                        <span>$11,506,153 Vol.</span>
                                                                    </div>
                                                                </div>

                                                                <div style={{ width: '50%' }} className={`cmmn_tbl_td `}>
                                                                    <div className='cmmn_tbl_td_rgt'>
                                                                        <h4>{'<15%'}</h4>
                                                                        <div className='cmmn_tbl_td_rgtbtn'>
                                                                            <button>Sell Yes 93.7¢</button>
                                                                        <button>Sell No 100.7¢</button>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className='cmmn_tbl_tr'>
                                                                <div style={{ width: '50%' }} className='cmmn_tbl_td'>
                                                                    <div className='cmmn_tbl_tdcnt'>
                                                                        <h5>November 12</h5>
                                                                        <span>$11,506,153 Vol.</span>
                                                                    </div>
                                                                </div>

                                                                <div style={{ width: '50%' }} className={`cmmn_tbl_td `}>
                                                                    <div className='cmmn_tbl_td_rgt'>
                                                                        <h4>{'<15%'}</h4>
                                                                        <div className='cmmn_tbl_td_rgtbtn'>
                                                                            <button>Sell Yes 93.7¢</button>
                                                                        <button>Sell No 100.7¢</button>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className='evet_insd_rgtcol'>
                                                <div className='evntbuy_sell_Card'>
                                                    <div className='evntbuy_sell_top'>
                                                        <img src={"https://res.cloudinary.com/dqtdd1frp/image/upload/v1762928251/whenwillpolitics_j4znog.webp"} />
                                                        <h5>November 12</h5>
                                                    </div>

                                                    <ul class="nav evnt_crd_tab nav-pills" id="pills-tab" role="tablist">
                                                        <li class="nav-item" role="presentation">
                                                            <button class="active" id="pills-buy-tab" data-bs-toggle="pill" data-bs-target="#pills-buy" type="button" role="tab" aria-controls="pills-buy" aria-selected="true">Buy</button>
                                                        </li>
                                                        <li class="nav-item" role="presentation">
                                                            <button class="" id="pills-sell-tab" data-bs-toggle="pill" data-bs-target="#pills-sell" type="button" role="tab" aria-controls="pills-sell" aria-selected="false">Sell</button>
                                                        </li>

                                                        <div className='evnt_crd_tabmarkt'>
                                                            Market <MdOutlineKeyboardArrowDown />
                                                        </div>
                                                    </ul>
                                                    <div class="tab-content evntbuy_tabcnt" id="pills-tabContent">
                                                        <div class="tab-pane evntbuy_ins_tab fade show active" id="pills-buy" role="tabpanel" aria-labelledby="pills-buy-tab" tabindex="0">
                                                            <div className='evntbuy_ins_cnt'>
                                                                <button className='evntbuy_ins_buy'>Yes 0.2$</button>
                                                                <button className='evntbuy_ins_no'>No 99.9¢</button>
                                                            </div>
                                                            <div className='buy_input_wrp'>
                                                                <div className='buy_input_cnt'>
                                                                    <h6>Amount</h6>
                                                                    <span>Balance $0.00</span>
                                                                </div>
                                                                <input placeholder='$0' />
                                                            </div>
                                                            <ul className='buy_ince_amut'>
                                                                <li>+$1</li>
                                                                <li>+$20</li>
                                                                <li>+$100</li>
                                                                <li>Max</li>
                                                            </ul>

                                                            <button className='buy_submit'>Buy Yes</button>
                                                        </div>
                                                        <div class="tab-pane sellbuy_ins_tab fade" id="pills-sell" role="tabpanel" aria-labelledby="pills-sell-tab" tabindex="0">
                                                            <div className='evntbuy_ins_cnt'>
                                                                <button className='evntbuy_ins_buy'>Yes 0$</button>
                                                                <button className='evntbuy_ins_no'>No 99.9¢</button>
                                                            </div>
                                                            <div className='buy_input_wrp'>
                                                                <div className='buy_input_cnt'>
                                                                    <h6>Shares</h6>
                                                                </div>
                                                                <input placeholder='0' />
                                                            </div>
                                                            <ul className='buy_ince_amut'>
                                                                <li>25%</li>
                                                                <li>50%</li>
                                                                <li>Max</li>
                                                            </ul>

                                                            <button className='sell_submit'>sell Yes</button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>

            </div>
        </div>
    )
}

export default EventDetails