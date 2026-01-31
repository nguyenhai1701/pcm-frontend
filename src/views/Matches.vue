<template>
  <div>
    <h2>🎾 Trận đấu giao hữu</h2>
    <button @click="showForm=true">+ Tạo trận</button>

    <table>
      <tr><th>Ngày</th><th>Người chơi</th><th>Kết quả</th></tr>
      <tr v-for="m in matches" :key="m.id">
        <td>{{ m.matchDate }}</td>
        <td>{{ m.team1_Player1Id }} vs {{ m.team2_Player1Id }}</td>
        <td>{{ m.winningSide }}</td>
      </tr>
    </table>
  </div>
</template>

<script>
import api from "../services/api"
export default{
  data(){return{matches:[]}},
  async mounted(){this.matches=(await api.get("/Matches")).data}
}
</script>
