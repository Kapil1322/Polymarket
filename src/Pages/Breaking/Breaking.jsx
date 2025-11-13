import React, { useState } from 'react'
import './breaking.css'
import '../../style.css'
import Header from '../../components/Header/Header'
import { TabContent } from '../utils/tabData'
import { TabContent2 } from './data'
import { HiOutlineTrendingUp } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";


const Breaking = () => {

      const [tabActive, setTabActive] = useState(2)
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
                    <div className='brek_insd_rowWrp'>

                      <div className='brek_insd_lftcol'>
                        <div className='brek_insd_bnner'>
                          <h5>Nov 13, 2025</h5>
                          <h2>Breaking News</h2>
                          <p>See the markets that moved the most in the last 24 hours</p>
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

                        <div className='body_inside_content'>
                          {
                            TabContent2.map((tabItem, i) => {
                              return (
                                <div
                                  key={i}
                                  className={`tab-pane fade ${tabActive2 == tabItem.id ? 'show active' : ''}`}
                                  id={`pills-${tabItem.tabTitle}`} role="tabpanel"
                                  aria-labelledby={`pills-${tabItem.tabTitle}-tab`}
                                  tabIndex="0"
                                >
                                  <div>{tabItem.tabTitle}</div>
                                </div>
                              )
                            })
                          }
                        </div>

                      </div>
                      <div className='brek_insd_rgtcol'>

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

export default Breaking