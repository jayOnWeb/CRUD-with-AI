import React, { useEffect, useState } from "react";
import { deleteNotes, getNotes } from "../api/NotesAPI";
import Form from "./Form";

const Notes = () => {
  const [notes, setNotes] = useState([]);

  const [editData, setEditData] = useState(null);

  useEffect(() => {
    const loadNotes = async () => {
      const res = await getNotes();
      setNotes(res.data);
    };

    loadNotes();
  }, []);

  const handleDelete = async (id) => {
    await deleteNotes(id);

    setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-center mb-10">My Notes</h1>
      <Form setNotes={setNotes} editData={editData} setEditData={setEditData} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {notes.map((note) => (
          <div
            key={note._id}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
          >
            <h2 className="text-xl font-semibold mb-2">{note.title}</h2>

            <p className="text-gray-600 mb-4">{note.content}</p>

            <button
              onClick={() => handleDelete(note._id)}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition active:scale-95"
            >
              Delete
            </button>

            <button 
            className="bg-blue-500 ml-2 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition active:scale-95"
            onClick={() => setEditData(note)}
            >
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notes;
