import axios from 'axios'
export default axios.create({ baseURL: 'http://localhost:7075', timeout: 6500 })
export const money = (n) => new Intl.NumberFormat('en-US').format(n) + ' UZS'
