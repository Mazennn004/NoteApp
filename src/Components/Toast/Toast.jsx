import React, { useContext, useEffect, useState } from 'react'
import { toastContext } from '../../Contexts/ToastContext'

export default function Toast() {
 const{isShow,setisShow}=useContext(toastContext)

   

 
  return (
    <div className="toast toast-top toast-center z-50">
   <div className={` alert alert-${isShow.status} ${isShow.display ? '' :'hidden'}`}>
    <span>{isShow.msg}.</span>
  </div>
</div>
  )
}
