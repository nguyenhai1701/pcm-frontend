import api from './api'

export default {
  getAll() {
    return api.get('/members')
  },
  create(data) {
    return api.post('/members', data)
  }
}
