import React from 'react'
import './banner.css'
import bannerimage from '../../assets/images/bannerimage.png'
import Head from '../../assets/images/Head.png'
import dark_head from '../../assets/images/head_dark.png'
import { useNavigate } from 'react-router'
const BannerSection = () => {
  const navigate = useNavigate()
  const handleChat = () => {
    navigate('/loginotp')
  }
  return (
    <div className='banner-wrapper container section-gap'>
      <div className='row'>
        <div className='col-lg-6'>
          <div className='bannerimage'>
            <img
              // src={bannerimage}
              src={Head}
              alt='banner'
              className='bannerimg-light img-fluid'
            />
            <img
              // src={bannerimage}

              src={dark_head}
              alt='banner'
              className='bannerimg-dark img-fluid'
            />
          </div>
        </div>
        <div className='col-lg-6'>
          <div className='content-wrapper text-start d-flex align-items-center h-100 flex-column'>
            <div className='content'>
              <span className='d-block'>Free from</span>{' '}
              <span className='d-block'>the clutches of</span>
              <span className='bold-italic m-0'>mental chaos</span>
            </div>
            <div className='position-relative text-center w-100 mt-3'>
              <div className='btn-background'></div>
              <button className='btn4' onClick={handleChat}>
                Rant Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BannerSection
