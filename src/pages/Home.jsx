import React from 'react'
import Header from '../components/Header'
import Specialitymenu from '../components/Specialitymenu'
import TopDoctors from '../components/TopDoctors'
import Banner from '../components/Banner'

const Home = () => {
  return (
    <div className="flex flex-col gap-10">
      <Header />
      <Specialitymenu />
      <TopDoctors />
      <Banner />
    </div>
  )
}

export default Home
