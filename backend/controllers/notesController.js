const Note = require("../models/Note");

const getNotes = async (req , res) => {
    try {
        const notes = await Note.find();
        res.json(notes);
    } catch (error) {
        res.status(500).json({message : "server error"});
    }
};

const createNotes = async (req , res) => {
    try {
        const {title , content} = req.body;
        
        const note = await Note.create({
            title,
            content
        });

        res.status(201).json(note);
    } catch (error) {
        res.json({message : "server error"});
    }
};

const deleteNote = async (req , res) => {
    try {
        const note = await Note.findByIdAndDelete(req.params.id);

        if(!note){
            return res.json({message : "Note not found"});
        }

        res.json({message : "Note deleted Successfully"});
    } catch (error) {
        res.json({message : "server error"});
        console.log(error);
    }
};

const updateNote = async (req , res) => {
    try {
        const {title , content} = req.body;

        const note = await Note.findByIdAndUpdate(
            req.params.id,
            {title , content},
            { returnDocument: "after" }
        );

        if(!note){
            return res.json({message : "Note not found..."});
        }

        res.json(note);
    } catch (error) {
        res.json({message : "server error"});
        console.log(error);
    }
}

module.exports = {
    getNotes,
    createNotes,
    deleteNote,
    updateNote
}