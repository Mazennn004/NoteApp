import React, { useContext, useEffect, useState } from "react";
import NoteCard from "./../NoteCard/NoteCard";
import axios from "axios";
import { useForm } from "react-hook-form";
import { toastContext } from "../../Contexts/ToastContext";
import { notesContext } from "../../Contexts/NotesContext";

export default function Notes() {
    const{setisShow}=useContext(toastContext);
    const{getUserNotes,setNotes,notes}=useContext(notesContext);

  const {register,handleSubmit} = useForm({
    defaultValues: {
        title:'',
        content:''
    },
  });

  async function addNote(val) {
    try{
    const{data}=await axios.post(`https://note-sigma-black.vercel.app/api/v1/notes`,val,{
        headers:{
            token:localStorage.getItem('token')
        }
    });
    if(data.msg==='done'){
        const noteCopy=structuredClone(notes);
        console.log(noteCopy);
        noteCopy.push(data.note);
       setNotes(noteCopy)
        
        
        
        setisShow({display:true,msg:'Note created',status:'success'})
       setTimeout(()=>{setisShow({display:false,msg:'',status:''})},3000);
    }}catch(err){
        console.log(err);
        setisShow({display:true,msg:err.response.data.msg,status:'error'})
        setTimeout(()=>{setisShow({display:false,msg:'',status:''})},3000);
    }

    
  }
  useEffect(()=>{
    getUserNotes();
  },[])
  return (
    <>
      <div className="flex justify-center items center mt-5  ">
        {/* Open the modal using document.getElementById('ID').showModal() method */}
        <button
          className="btn bg-emerald-500 p-5"
          onClick={() => document.getElementById("my_modal_2").showModal()}
        >
        Add Note
        </button>
        <dialog id="my_modal_2" className="modal">
          <form onSubmit={handleSubmit(addNote)} className="modal-box flex flex-col gap-6 justify-center items-center">
            <span className="text-center text-3xl"> Add Note</span>
            <input {...register('title')} type="text" placeholder="Title here" className="input input-ghost" />
           <textarea  {...register('content')}placeholder="Bio" className="textarea textarea-md"></textarea>
           <button onClick={()=> document.getElementById("my_modal_2").close()} className="btn bg-emerald-500">Add</button>
          </form>
          <form method="dialog" className="modal-backdrop">
            <button>close</button>
          </form>
        </dialog>
      </div>
      <div className="container mx-auto">
        <div className="flex flex-wrap gap-3">
          {notes.length!=0  ?  notes.map((n) => {
            return <NoteCard key={n._id} content={n}/>;
          }) : <span className="text-cetner text-lg text-emerald-500">No Notes yet</span>}
        </div>
      </div>
    </>
  );
}
