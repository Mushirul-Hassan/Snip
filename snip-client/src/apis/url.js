import axios from'axios';


export const createUrl = (data) => axios.post('import.meta.env.VITE_API_URL/api/url/create');
// console.log(createUrl);
