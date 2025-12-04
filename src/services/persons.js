import axios from 'axios'

const baseUrl =
  import.meta.env.MODE === 'production'
    ? '/api/persons'                       // cuando usamos el build
    : 'http://localhost:3001/api/persons'  // cuando usamos Vite (5173)

const getAll = () => axios.get(baseUrl).then(res => res.data)

const create = (newPerson) =>
  axios.post(baseUrl, newPerson).then(res => res.data)

const update = (id, updatedPerson) =>
  axios.put(`${baseUrl}/${id}`, updatedPerson).then(res => res.data)

const remove = (id) =>
  axios.delete(`${baseUrl}/${id}`).then(res => res.data)

export default { getAll, create, update, remove }
