import React, { useContext, useEffect } from "react";
import login from "../../../public/note-ap.svg";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from './../../schema/login.schema';
import axios from "axios";
import { toastContext } from "../../Contexts/ToastContext";
export default function Login() {
  const{setisShow}=useContext(toastContext);
 const navigate=useNavigate()
 const {register,handleSubmit,formState}=useForm({
defaultValues:{
  email:'',
  password:''
},
resolver:zodResolver(loginSchema)
 })
async function handleLogin(values){
try{
const{data}=await axios.post(`https://note-sigma-black.vercel.app/api/v1/users/signIn`,values)
if(data.msg='done'){
setisShow({display:true,msg:'logged in successfully',status:'success'});
localStorage.setItem('token',`3b8ny__${data.token}`);
 setTimeout(()=>{setisShow({display:false,msg:'',status:''})},3000);
navigate('/home')
}
}catch(err){
console.log(err);
setisShow({display:true,msg:'error logging in',status:'error'});
 setTimeout(()=>{setisShow({display:false,msg:'',status:''})},3000)

}

  
 }
 useEffect(()=>{
  if(localStorage.getItem('token')){
    navigate('/home');

    
  }
},[])

    return (
    <div className="flex items-center justify-center  h-screen">
        <div className="container mx-auto border-[2px] border-emerald-400 rounded-xl flex flex-wrap p-10">
      <div className="w-full md:w-1/2 flex  flex-col">
        <h1 className="text-4xl text-start m-7">
          Note <span className="text-emerald-500">App</span>
        </h1>
        <figure className="flex justify-center items-centerw w-full">
          <img src={login} alt="login-image" className="w-1/2" />
        </figure>
      </div>
      <div className="w-full  md:w-1/2 flex justify-center items-center">
        <div className="border-emerald-500 border-[2px] rounded-xl flex flex-col justify-center items-center">
          <span className="text-emerald-500 text-center text-lg m-3">Log In</span>
         <form onSubmit={handleSubmit(handleLogin)}>
             <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
            <legend className="fieldset-legend">Login</legend>

            <label className="label">Email</label>
            <input {...register('email')} type="email" className="input" placeholder="Email" />
             { formState.errors.email && <span className="text-red-500 mt-2 ">{formState.errors.email.message}</span>}

            <label className="label">Password</label>
            <input {...register('password')}  type="password" className="input" placeholder="Password" />
 { formState.errors.password && <span className="text-red-500 mt-2 ">{formState.errors.password.message}</span>}
            <button className="btn bg-emerald-500 mt-4">Login</button>
            <span onClick={()=>{navigate('/signup')}} className="mt-3 capitalize hover:underline hover:text-emerald-500 cursor-pointer text-md">
                register
            </span>
          </fieldset>
         </form>
        </div>
      </div>
    </div>

    </div>
  );
}
