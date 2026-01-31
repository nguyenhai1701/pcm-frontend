import { createRouter, createWebHistory } from "vue-router"

import Login from "../views/Login.vue"
import MainLayout from "../layouts/MainLayout.vue"
import Dashboard from "../views/Dashboard.vue"
import Members from "../views/Members.vue"
import Courts from "../views/Courts.vue"
import Booking from "../views/Booking.vue"

const routes = [
  // 👉 MỞ WEB LÀ VÀO LOGIN
  { path: "/", redirect: "/login" },

  { path: "/login", component: Login },

  {
    path: "/app",              // 👈 đổi sang /app cho rõ ràng sau khi login
    component: MainLayout,
    children: [
      { path: "", component: Dashboard },        // /app
      { path: "members", component: Members },   // /app/members
      { path: "courts", component: Courts },
      { path: "bookings", component: Booking },
      { path: "finance", component: () => import("../views/Finance.vue") },
      { path: "news", component: () => import("../views/News.vue") },
      { path: "matches", component: () => import("../views/Matches.vue") },
      { path: "duels", component: () => import("../views/Duels.vue") },
      { path: "minigames", component: () => import("../views/MiniGames.vue") }
    ],
  },

  // 👉 nếu gõ link sai → về login
  { path: "/:pathMatch(.*)*", redirect: "/login" },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
