<template>
  <div class="login-container">
    <div class="login-card">
      <h2>PCM Login</h2>

      <input v-model="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Password" />

      <button @click="login">Đăng nhập</button>
    </div>
  </div>
</template>

<script>
import api from "../services/api"

export default {
  data() {
    return { email: "", password: "" }
  },
  methods: {
    async login() {
      try {
        const res = await api.post("/Auth/login", {
          email: this.email,
          password: this.password
        })
        localStorage.setItem("token", res.data.token)
        this.$router.push("/")
      } catch {
        alert("Sai tài khoản hoặc mật khẩu")
      }
    }
  }
}
</script>

<style scoped>
.login-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(120deg, #1e3c72, #2a5298);
}

.login-card {
  background: white;
  padding: 40px;
  border-radius: 12px;
  width: 320px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  text-align: center;
}

input {
  width: 100%;
  margin: 10px 0;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ccc;
}

button {
  width: 100%;
  padding: 10px;
  margin-top: 15px;
  background: #2a5298;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
button:hover { opacity: 0.9; }
</style>
