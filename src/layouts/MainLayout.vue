<template>
  <div class="layout">
    <aside class="sidebar">
      <h2>🏸 PCM Club</h2>

      <router-link to="/">🏠 Dashboard</router-link>

      <h4>⚙️ Operations</h4>
      <router-link to="/members">👥 Hội viên</router-link>
      <router-link to="/finance">💰 Quỹ CLB</router-link>
      <router-link to="/news">📢 Tin tức</router-link>

      <h4>📅 Daily Activities</h4>
      <router-link to="/courts">🏟️ Sân</router-link>
      <router-link to="/bookings">🗓️ Đặt sân</router-link>
      <router-link to="/matches">🎾 Trận giao hữu</router-link>

      <h4>🏆 Events</h4>
      <router-link to="/duels">⚔️ Thách đấu</router-link>
      <router-link to="/minigames">🎯 Mini Game</router-link>
    </aside>

    <main class="content">
      <header class="topbar">
        <span>CLB "Vợt Thủ Phố Núi"</span>
        <button @click="logout">Đăng xuất</button>
      </header>

      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  methods:{
    logout(){
      localStorage.removeItem("token")
      this.$router.push("/login")
    }
  }
}
</script>
