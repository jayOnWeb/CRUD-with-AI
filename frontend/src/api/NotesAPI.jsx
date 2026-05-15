import axios from "axios";

const api = axios.create({
    baseURL : 'http://localhost:3000',
});

export const getNotes = () => {
    const res = api.get('/api/notes');
    return res;
};

export const deleteNotes = (id) => {
    return api.delete(`/api/notes/${id}`);
}

export const postNotes = (note) => {
    return api.post('/api/notes' , note);
}

export const editNotes = (id , note) => {
    return api.put(`/api/notes/${id}` , note);
}