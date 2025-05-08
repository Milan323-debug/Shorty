import React from 'react'
import VideoList from './_components/VideoList'

const Dashboard = () => {
  return (
    <div className="h-full">
      <h2 className='text-2xl font-semibold mb-6'>My Videos</h2>
      <VideoList />
    </div>
  )
}

export default Dashboard