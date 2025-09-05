import React, { useContext } from 'react'
import { toastContext } from '../../Contexts/ToastContext'
import axios from 'axios';
import { notesContext } from '../../Contexts/NotesContext';
import { useForm } from 'react-hook-form';


export default function NoteCard({content}) {
    const {setisShow}=useContext(toastContext);
  const{getUserNotes,setNotes,notes}=useContext(notesContext);
  const{register,handleSubmit}=useForm({
    defaultValues:{
      title:'',
      content:'',
    }
  })
  async function deleteNote(){
    try{
const {data}=await axios.delete(`https://note-sigma-black.vercel.app/api/v1/notes/${content._id}`,{
    headers:{
        token:localStorage.getItem('token')
    }
})

if(data.msg==='done'){
  getUserNotes();
    setisShow({display:true,msg:'deleted successfully',status:'success'});
     setTimeout(()=>{setisShow({display:false,msg:'',status:''})},3000);
}

    }catch(err){
        console.log(err);
        
           setisShow({display:true,msg:'could not delete note',status:'error'});
     setTimeout(()=>{setisShow({display:false,msg:'',status:''})},3000);
    }
    }
  async  function editNote(val){
    const{data}=await axios.put(`https://note-sigma-black.vercel.app/api/v1/notes/${content._id}`,val,{headers:{token:localStorage.getItem('token')}});
    if(data.msg==='done'){
      getUserNotes();
    setisShow({display:true,msg:'edited successfully',status:'success'});
     setTimeout(()=>{setisShow({display:false,msg:'',status:''})},3000);
    }else{
      console.log(err);
        
           setisShow({display:true,msg:'could not edit note',status:'error'});
     setTimeout(()=>{setisShow({display:false,msg:'',status:''})},3000);
    }
    
    }
  return (
    <div className="card w-96 bg-base-100 card-lg shadow-sm">
  <div className="card-body">
    <h2 className="card-title">{content.title}</h2>
    <p>{content.content}</p>
    <div className="justify-end card-actions">
      <button onClick={()=>{deleteNote()}} className="btn btn-error">Delete</button>
   {/* Open the modal using document.getElementById('ID').showModal() method */}
<button className="btn btn-warning" onClick={()=>document.getElementById('my_modal_3').showModal()}>Edit</button>
<dialog id="my_modal_3" className="modal">
   <form onSubmit={handleSubmit(editNote)} className="modal-box flex flex-col gap-6 justify-center items-center">
            <span className="text-center text-3xl"> Edit Note</span>
            <input {...register('title')} type="text" placeholder={content.title} className="input input-ghost" />
           <textarea  {...register('content')}placeholder={content.content} className="textarea textarea-md"></textarea>
           <button onClick={()=> document.getElementById("my_modal_3").close()} className="btn bg-emerald-500">Save</button>
          </form>
  <form method="dialog" className="modal-backdrop">
    <button>close</button>
  </form>
</dialog>
    </div>
  </div>
</div>
  )
}
