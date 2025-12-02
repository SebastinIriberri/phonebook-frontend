import axios from 'axios';

const baseUrl =
  import.meta.env.MODE === 'production'
    ? 'https://phonebook-backend-r5w8.onrender.com/api/persons'
    : 'http://localhost:3001/api/persons'

const getAll = () => {
  return axios.get(baseUrl).then(response => response.data)
}

const create = (newPerson) => {
  return axios.post(baseUrl, newPerson).then(response => response.data)
}

const update = (id, updatedPerson) => {
  return axios.put(`${baseUrl}/${id}`, updatedPerson).then(response => response.data)
}

const remove = (id) => {
  return axios.delete(`${baseUrl}/${id}`).then(response => response.data)
}


export default {
  getAll,
  create,
  update,
  remove,
};