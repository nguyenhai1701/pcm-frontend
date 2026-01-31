import api from './api'

export default {
  getAll() {
    return api.get('/bookings')
  },
  create(data) {
    return api.post('/bookings', data)
  }
}
