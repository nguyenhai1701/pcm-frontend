<template>
  <div>
    <h1>Courts</h1>

    <div class="top-bar">
      <button @click="showForm = true">+ Thêm sân</button>
    </div>

    <table>
      <tr>
        <th>ID</th>
        <th>Tên sân</th>
        <th>Giá / giờ</th>
        <th></th>
      </tr>
      <tr v-for="c in courts" :key="c.id">
        <td>{{ c.id }}</td>
        <td>{{ c.name }}</td>
        <td>{{ c.pricePerHour }}</td>
        <td>
          <button @click="editCourt(c)">Sửa</button>
          <button @click="deleteCourt(c.id)" class="danger">Xoá</button>
        </td>
      </tr>
    </table>

    <!-- FORM -->
    <div v-if="showForm" class="modal">
      <div class="form-card">
        <h3>{{ editing ? "Sửa sân" : "Thêm sân" }}</h3>
        <input v-model="form.name" placeholder="Tên sân" />
        <input v-model="form.pricePerHour" type="number" placeholder="Giá" />

        <button @click="saveCourt">Lưu</button>
        <button @click="closeForm">Huỷ</button>
      </div>
    </div>
  </div>
</template>

<script>
import api from "../services/api"

export default {
  data() {
    return {
      courts: [],
      showForm: false,
      editing: false,
      form: { id: null, name: "", pricePerHour: 0 }
    }
  },
  async mounted() {
    this.loadCourts()
  },
  methods: {
    async loadCourts() {
      const res = await api.get("/Courts")
      this.courts = res.data
    },
    editCourt(c) {
      this.form = { ...c }
      this.editing = true
      this.showForm = true
    },
    async saveCourt() {
      if (this.editing) {
        await api.put(`/Courts/${this.form.id}`, this.form)
      } else {
        await api.post("/Courts", this.form)
      }
      this.closeForm()
      this.loadCourts()
    },
    async deleteCourt(id) {
      if (confirm("Xoá sân này?"))
        await api.delete(`/Courts/${id}`)
      this.loadCourts()
    },
    closeForm() {
      this.showForm = false
      this.editing = false
      this.form = { id: null, name: "", pricePerHour: 0 }
    }
  }
}
</script>
