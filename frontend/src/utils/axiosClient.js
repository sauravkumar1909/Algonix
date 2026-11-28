import axios from "axios"

const axiosClient =  axios.create({
    baseURL: 'https://algonix-backend-ahtf.onrender.com',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    }
});


export default axiosClient;

