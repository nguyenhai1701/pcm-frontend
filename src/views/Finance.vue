<template>
  <div>
    <h2>💰 Quản lý Quỹ CLB</h2>
    <button @click="showForm=true">+ Thêm giao dịch</button>

    <table>
      <tr><th>Loại</th><th>Số tiền</th><th>Danh mục</th></tr>
      <tr v-for="t in transactions" :key="t.id">
        <td>{{ t.type }}</td>
        <td>{{ t.amount }}</td>
        <td>{{ t.categoryName }}</td>
      </tr>
    </table>
  </div>
</template>

<script>
import api from "../services/api"
export default {
  data(){return{transactions:[],showForm:false}},
  async mounted(){
    this.transactions=(await api.get("/Transactions")).data
  }
}
</script>
