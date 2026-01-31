<template>
  <div class="dashboard">
    <div class="card">👥 Hội viên: {{ stats.members }}</div>
    <div class="card">🗓️ Booking hôm nay: {{ stats.bookingsToday }}</div>
    <div class="card">💰 Quỹ CLB: {{ stats.balance }} đ</div>
    <div class="card" :class="{ danger: stats.balance < 0 }">
      ⚠️ Trạng thái quỹ: {{ stats.balance < 0 ? "ÂM QUỸ" : "ỔN ĐỊNH" }}
    </div>
  </div>
</template>

<script>
import api from "../services/api"
export default {
  data(){return{stats:{members:0,bookingsToday:0,balance:0}}},
  async mounted(){
    this.stats.members = (await api.get("/Members")).data.length
    this.stats.bookingsToday = (await api.get("/Bookings")).data.length
    this.stats.balance = (await api.get("/Transactions/total")).data
  }
}
</script>

<style>
.dashboard { display:grid; grid-template-columns:repeat(4,1fr); gap:20px }
.card {
  background:white; padding:20px; border-radius:10px;
  box-shadow:0 3px 8px rgba(0,0,0,.05); font-size:18px
}
.card.danger { background:#ffdddd; color:red }
</style>
