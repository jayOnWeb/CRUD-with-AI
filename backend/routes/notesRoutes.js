const express = require("express");

//This creates a mini route handler.
//app = main server
//router = small route manager

const router = express.Router();

const {getNotes , createNotes , deleteNote , updateNote} = require('../controllers/notesController');


router.get('/' , getNotes);
router.post('/' , createNotes);
router.delete('/:id' , deleteNote);
router.put('/:id', updateNote);

module.exports = router;