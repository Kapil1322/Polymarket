import React from 'react'
import { Link } from 'react-router-dom'
import { IoSearch } from "react-icons/io5";
import { TbAlertCircleFilled } from "react-icons/tb";
import { GiHamburgerMenu } from "react-icons/gi";
import './header.css'

const Header = () => {
  return (
    <div className='header_Main'>
        <div className='header_lft'>
              <Link>
                <img src={new URL("../../assets/image/logo_icon.webp", import.meta.url)} />
                  Polymarket
                  <span>

                  </span>
              </Link>
              <div className='header_iputwrp'>
                <div className='header_iput'>
                    <span><IoSearch /></span>
                    <input placeholder='Search polymarket' />
                    <span className='slash'>/</span>
                </div>
                <div className='head_howAler'> <TbAlertCircleFilled /> How it works</div>
              </div>
        </div>
        <div className='header_rgt'>
            <button className='login'>Log In</button>
            <button className='signup'>Sign Up</button>
            <div className='headr_hambur'>
                <GiHamburgerMenu />
            </div>
        </div>
    </div>
  )
}

export default Header