import React, { useContext,useEffect } from "react";
import login from "../../../public/note-ap.svg";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { registerSchema } from "../../schema/register.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { toastContext } from "../../Contexts/ToastContext";

export default function Signup() {
const {setisShow}=useContext(toastContext);
  const navigate = useNavigate();
  const {register,handleSubmit,formState} = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      age: "",
      phone: "",
    },
    resolver:zodResolver(registerSchema)
  });
 
  
async function handleSignUp(values){
try{
const {data}=await axios.post(`https://note-sigma-black.vercel.app/api/v1/users/signUp`,values);
if(data.msg==='done'){
setisShow({display:true,msg:'Account created',status:'success'})
 setTimeout(()=>{setisShow({display:false,msg:'',status:''})},3000)
navigate('/');}
}
catch(err){
console.log('error',err?.response?.data?.msg);
setisShow({display:true,msg:err?.response?.data?.msg,status:'error'});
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
            <span className="text-emerald-500 text-center text-lg m-3">
              Sign Up
            </span>
            <form onSubmit={handleSubmit(handleSignUp)}>
              <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                <legend className="fieldset-legend">Sign Up</legend>

                <label className="label">Name</label>
                <input {...register('name')} type="text" className="input" placeholder="Name" />
              { formState.errors.name && <span className="text-red-500 mt-2 ">{formState.errors.name.message}</span>}
                <label className="label">Email</label>
                <input {...register('email')}  type="email" className="input" placeholder="Email" />
              { formState.errors.email && <span className="text-red-500 mt-2 ">{formState.errors.email.message}</span>}
                <label className="label">Password</label>
                <input
                {...register('password')} 
                  type="password"
                  className="input"
                  placeholder="Password"
                />
               { formState.errors.password && <span className="text-red-500 mt-2 ">{formState.errors.password.message}</span>}
                <label className="label">age</label>
                <input type="number" {...register('age')}  className="input" placeholder="age" />
            { formState.errors.age && <span className="text-red-500 mt-2 ">{formState.errors.age.message}</span>}
                <label className="label">phone</label>
                <input type="tel" {...register('phone')}  className="input" placeholder="number" />
                { formState.errors.phone && <span className="text-red-500 mt-2 ">{formState.errors.phone.message}</span>}

                <button className="btn bg-emerald-500 mt-4">SignUp</button>
              
                <span
                  onClick={() => {
                    navigate("/");
                  }}
                  className="mt-3 capitalize hover:underline hover:text-emerald-500 cursor-pointer text-md"
                >
                  log in
                </span>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
