<template>
  <div class="page">
    <h1>📅 Đặt sân</h1>

    <!-- FORM ĐẶT SÂN -->
    <div class="card">
      <h3>Tạo Booking mới</h3>

      <div class="form-grid">
        <input v-model="form.memberId" placeholder="Member ID" />
        <input v-model="form.courtId" placeholder="Court ID" />
        <input type="datetime-local" v-model="form.startTime" />
        <input type="datetime-local" v-model="form.endTime" />
      </div>

      <button @click="createBooking">Đặt sân</button>
      <p v-if="error" class="error">{{ error }}</p>
    </div>

    <!-- DANH SÁCH BOOKING -->
    <div class="card">
      <h3>Danh sách Booking</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Member</th>
            <th>Court</th>
            <th>Bắt đầu</th>
            <th>Kết thúc</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in bookings" :key="b.id">
            <td>{{ b.id }}</td>
            <td>{{ b.memberId }}</td>
            <td>{{ b.courtId }}</td>
            <td>{{ format(b.startTime) }}</td>
            <td>{{ format(b.endTime) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import bookingService from '../services/bookingService'

export default {
  data() {
    return {
      bookings: [],
      error: '',
      form: {
        memberId: '',
        courtId: '',
        startTime: '',
        endTime: ''
      }
    }
  },
  methods: {
    async loadBookings() {
      const res = await bookingService.getAll()
      this.bookings = res.data
    },
    async createBooking() {
      this.error = ''
      try {
        await bookingService.create(this.form)
        this.loadBookings()
      } catch (err) {
        this.error = '❌ Trùng lịch hoặc dữ liệu sai!'
      }
    },
    format(dt) {
      return new Date(dt).toLocaleString()
    }
  },
  mounted() {
    this.loadBookings()
  }
}
</script>

<style scoped>
.card {
  background: white;
  padding: 16px;
  margin-top: 20px;
  border-radius: 10px;
  box-shadow: 0 3px 10px rgba(0,0,0,0.05);
}
.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 10px;
}
button {
  background: #1976d2;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
}
.error {
  color: red;
  margin-top: 8px;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 8px;
  border-bottom: 1px solid #eee;
}
</style>
