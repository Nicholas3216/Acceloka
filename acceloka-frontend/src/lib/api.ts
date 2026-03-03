import axios from 'axios';

const api = axios.create({
  // Port 5023 sudah sesuai dengan konfigurasi launchSettings.json API Anda
  baseURL: 'http://localhost:5023/api/v1', 
});

export default api;