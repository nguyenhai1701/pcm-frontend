<template>
  <div class="page">
    <h1>👥 Quản lý Hội viên</h1>

    <!-- THÊM HỘI VIÊN -->
    <div class="card">
      <h3>Thêm hội viên</h3>

      <div class="form-grid">
        <input v-model="form.fullName" placeholder="Họ và tên" />
        <input v-model="form.phoneNumber" placeholder="Số điện thoại" />
        <input v-model="form.email" placeholder="Email" />
        <input v-model.number="form.rank" placeholder="Rank DUPR (vd: 3.5)" />
      </div>

      <button @click="createMember">Thêm hội viên</button>
      <p v-if="error" class="error">{{ error }}</p>
    </div>

    <!-- DANH SÁCH HỘI VIÊN -->
    <div class="card">
      <h3>Danh sách hội viên</h3>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Họ tên</th>
            <th>Email</th>
            <th>SĐT</th>
            <th>Rank</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="m in members" :key="m.id">
            <td>{{ m.id }}</td>
            <td>{{ m.fullName }}</td>
            <td>{{ m.email }}</td>
            <td>{{ m.phoneNumber }}</td>
            <td>⭐ {{ m.rank }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import memberService from '../services/memberService'

export default {
  data() {
    return {
      members: [],
      error: '',
      form: {
        fullName: '',
        phoneNumber: '',
        email: '',
        rank: 3.0
      }
    }
  },
  methods: {
    async loadMembers() {
      const res = await memberService.getAll()
      this.members = res.data
    },
    async createMember() {
      this.error = ''
      try {
        await memberService.create(this.form)
        this.loadMembers()
      } catch (err) {
        this.error = '❌ Không thể thêm hội viên'
      }
    }
  },
  mounted() {
    this.loadMembers()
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
  background: #2e7d32;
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