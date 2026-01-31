import { createRouter, createWebHistory } from "vue-router"

import Login from "../views/Login.vue"
import MainLayout from "../layouts/MainLayout.vue"
import Dashboard from "../views/Dashboard.vue"
import Members from "../views/Members.vue"
import Courts from "../views/Courts.vue"
import Booking from "../views/Booking.vue"

const routes = [
  { path: "/login", component: Login },

  {
    path: "/",
    component: MainLayout,
    children: [
      { path: "", component: Dashboard },
      { path: "members", component: Members },
      { path: "courts", component: Courts },
      { path: "bookings", component: Booking },
      { path: "finance", component: () => import("../views/Finance.vue") },
      { path: "news", component: () => import("../views/News.vue") },
      { path: "matches", component: () => import("../views/Matches.vue") },
      { path: "duels", component: () => import("../views/Duels.vue") },
      { path: "minigames", component: () => import("../views/MiniGames.vue") },
      { path: "members", component: () => import("../views/Members.vue") }

    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
