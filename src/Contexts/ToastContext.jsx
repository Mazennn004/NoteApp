import React, { createContext, useState } from 'react'
export const toastContext=createContext();
export default function ToastContextProvider(props) {
    const [isShow,setisShow]=useState({display:false,msg:'',status:''});
    return (
    <toastContext.Provider value={{setisShow,isShow}}>
      {props.children}
    </toastContext.Provider>
  )
}
