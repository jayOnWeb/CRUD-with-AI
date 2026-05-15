import React, { useEffect, useState } from "react";
import { editNotes, postNotes } from "../api/NotesAPI";
import axios from "axios";

const Form = ({ setNotes, editData, setEditData }) => {
  const [addData, setAddData] = useState({
    title: "",
    content: "",
  });
  const [aiPrompt, setAiPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editData) {
      setAddData({
        title: editData.title,
        content: editData.content,
      });
    }
  }, [editData]);

  const changeHandler = (e) => {
    const { name, value } = e.target;

    setAddData({ ...addData, [name]: value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    // validation first
    if (addData.title === "" || addData.content === "") {
      alert("enter title and content both!");
      return;
    }

    //edit mode
    if (editData) {
      const res = await editNotes(editData._id, addData);

      setNotes((prevNotes) =>
        prevNotes.map((note) => (note._id === editData._id ? res.data : note)),
      );

      setEditData(null);
    }

    // create Mode
    else {
      const res = await postNotes(addData);

      setNotes((prevNotes) => [...prevNotes, res.data]);
    }

    setAddData({
      title: "",
      content: "",
    });
  };

  const handleAIAdd = async () => {
    if (!aiPrompt) {
      alert("Enter something for AI");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:3000/api/ai/add-note", {
        prompt: aiPrompt,
      });

      const data = res.data;

      setNotes((prev) => [data, ...prev]);

      setAiPrompt("");
    } catch (err) {
      console.log(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submitHandler}
      className="max-w-xl mx-auto mb-10 bg-white p-6 rounded-xl shadow-md flex flex-col gap-4"
    >
      <input
        type="text"
        onChange={changeHandler}
        name="title"
        value={addData.title}
        placeholder="enter title..."
        className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <input
        type="text"
        onChange={changeHandler}
        name="content"
        value={addData.content}
        placeholder="enter content..."
        className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <textarea
        value={aiPrompt}
        onChange={(e) => setAiPrompt(e.target.value)}
        placeholder="Write with AI... for example: tomorrow gym jana hai 7pm"
        className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
      ></textarea>

      <button
        type="button"
        onClick={handleAIAdd}
        disabled={loading}
        className={`bg-purple-500 text-white font-semibold py-2 rounded-lg transition cursor-pointer 
    ${loading ? "opacity-50 cursor-not-allowed" : "hover:bg-purple-600"}`}
      >
        {loading ? "Generating..." : "Add Note with AI"}
      </button>

      <input
        type="submit"
        value={editData ? "Update Note" : "Add Note"}
        className="bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition cursor-pointer"
      />
    </form>
  );
};

export default Form;
