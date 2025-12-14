import React from 'react'
import { PuffLoader } from 'react-spinners'

function Loading() {
  return (
    <div className="w-full  h-full flex items-center justify-center">
        <PuffLoader/>
    </div>
  )
}

export default Loading