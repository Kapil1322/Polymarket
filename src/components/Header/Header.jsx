import React from 'react'
import { Link } from 'react-router-dom'
import { IoSearch } from "react-icons/io5";
import { TbAlertCircleFilled } from "react-icons/tb";
import './header.css'

const Header = () => {
  return (
    <div className='header_Main'>
        <div className='header_lft'>
              <Link>
                  Polymarket
                  <span>

                  </span>
              </Link>
              <div className='header_iputwrp'>
                <div className='header_iput'>
                    <span><IoSearch /></span>
                    <input placeholder='Search polymarket' />
                </div>
                <div className='head_howAler'> <TbAlertCircleFilled /> How it works</div>
              </div>
        </div>
        <div className='header_rgt'>
            <button>Login</button>
            <button>Sign Up</button>
        </div>
    </div>
  )
}

export default Header