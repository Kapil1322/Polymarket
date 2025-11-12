import React, { useState } from 'react'
import './trending.css'
import Header from '../../components/Header/Header'
import { TabContent, TabContent2 } from './data'
import { HiOutlineTrendingUp } from "react-icons/hi";
import { VscSettings } from "react-icons/vsc";
import { FaRegBookmark } from "react-icons/fa6";
import { MdOutlineBookmarkBorder } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { ImGift } from "react-icons/im";
import { GoBookmark } from "react-icons/go";

const Trending = () => {
  const [tabActive, setTabActive] = useState(1)
  const [tabActive2, setTabActive2] = useState(1)
  return (
    <div className='main_page_wrp'>
      <Header />
      <div className='main_pages_common'>
        <div className='tab_main_wrp'>
          <ul className="nav mb-3" id="pills-tab" role="tablist">
            {
              TabContent.map((item, i) => {
                return (
                  <li key={i}
                    onClick={() => {
                      // setTabActive(item.id);
                    }} role="presentation">
                    <button
                      className={`${tabActive == item.id ? 'active' : ''} common_tabbtn`}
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
                      <div className='card_row_main'>
                        
                        <div className='card_row_crd'>
                          <div className='card1_img'>
                            <img src={new URL("../../assets/image/card_img1.webp", import.meta.url)} alt='' />
                            <h1>When will the Government shutdown end? </h1>
                          </div>

                          <div className='card1_contn_wrp'>
                          <div className='card1_contn'>
                            <Link>November 8-11</Link>
                            <div className='card1_contnYes'>
                              <span>{'<1%'}</span>
                              <button className='card1_Yesbtn'>Yes</button>
                              <button className='card1_Nobtn'>No</button>
                            </div>
                          </div>

                          <div className='card1_contn'>
                            <Link>November 12-15</Link>
                            <div className='card1_contnYes'>
                              <span>{'96%'}</span>
                              <button className='card1_Yesbtn'>Yes</button>
                              <button className='card1_Nobtn'>No</button>
                            </div>
                          </div>
                          </div>

                          <div className='card1_bottom'>
                            <div className='card1_bottom_lft'>
                              <span>{`$32m Vol.`}</span>
                            <span>
                              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12"><title>repeat-3</title><g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" stroke="currentColor"><polyline points="9.25 4.75 11.25 2.75 9.25 .75"></polyline><path d="m11,2.75H3.25c-1.105,0-2,.895-2,2v.5"></path><polyline points="2.75 7.25 .75 9.25 2.75 11.25"></polyline><path d="m1,9.25h7.75c1.105,0,2-.895,2-2v-.5"></path></g></svg>
                              {` daily`}
                            </span>
                            </div>
                            <div className='card1_bottom_rgt'>
                              <span>
                                <ImGift />
                              </span>
                              <span>
                                <GoBookmark  />
                              </span>
                            </div>
                          </div>
                        </div>
 
                        <div className='card_row_crd card_row_crd2'>

                          <div className='card2_imgwrp'>
                            <div className='card2_img'>
                              <img src={new URL("../../assets/image/card2_img1.webp", import.meta.url)} alt='' />
                              <span>Nuggets</span>
                            </div>
                            <h6>100%</h6>
                          </div>

                          <div className='card2_imgwrp'>
                            <div className='card2_img'>
                              <img src={new URL("../../assets/image/card2_img2.webp", import.meta.url)} alt='' />
                              <span>Kings</span>
                            </div>
                            <h6>0%</h6>
                          </div>

                          <div className='card2_btnWrp'>
                            <button className='card2_btn1'>Nuggets</button>
                            <button className='card2_btn2'>Kings</button>
                          </div>

                          <div className='card2_bottom'>
                            <div className='card2_bottom_lft'>
                              <span>{`$255k Vol.`}</span>
                            <span>
                              {` NBA`}
                            </span>
                            <span>
                              {` Tomorrow 9:00 AM`}
                            </span>
                            </div>
                            <div className='card2_bottom_rgt'>
                              <span>
                                <GoBookmark  />
                              </span>
                            </div>
                          </div>

                        </div>
 
                        <div className='card_row_crd card_row_crd3'>
                           <div className='card3_img'>
                            <img src={new URL("../../assets/image/card_img1.webp", import.meta.url)} alt='' />
                            <h1>Will a new country join the Abraham Accords in 2025? </h1>
                          </div>
                          

                        </div>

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
      </div>
    </div>
  )
}

export default Trending