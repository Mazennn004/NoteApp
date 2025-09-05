import axios from 'axios';
import React, { createContext,useState } from 'react'

export let notesContext=createContext();
export default function NotesContext({children}) {
      const [notes, setNotes] = useState([]);
    async function getUserNotes() {
    try {
      const { data } = await axios.get(
        `https://note-sigma-black.vercel.app/api/v1/notes`,
       {
        headers:{
            token:localStorage.getItem('token'),
        }
       }
      );
      if ((data.msg = "done")) {
        console.log(data.notes);

        setNotes(data.notes);
      }
    } catch (err) {
      setNotes([])
        console.log(err.response.data.msg);
      
    }
  }
      return (
    <notesContext.Provider value={{notes,setNotes,getUserNotes}}>
      {children}
    </notesContext.Provider>
  )
}
