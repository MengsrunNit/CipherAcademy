import DiscoveryView from './views/DiscoveryView.vue'
import { createRouter, type RouterHistory } from 'vue-router'
import LearnView from './views/LearnView.vue'
import Dashboard from './views/Dashboard.vue'
import Editor from './views/Editor.vue'
import MissionsView from './views/MissionsView.vue'
import LockerView from './views/LockerView.vue'

export function createAcademyRouter(history: RouterHistory) {
  return createRouter({
    history,
    routes: [
      { path: '/stories/enigma', name: 'enigma', component: DiscoveryView },
      { path: '/concepts/encryption', name: 'encryption', component: DiscoveryView },
      { path: '/paths/secret-messages', name: 'path', component: DiscoveryView },
      { path: '/', name: 'home', component: Dashboard },
      { path: '/library', name: 'library', component: Dashboard },
      { path: '/lessons/:id', name: 'reader', component: Dashboard },
      { path: '/admin', name: 'admin', component: Editor },
      { path: '/learn', name: 'learn', component: LearnView },
      { path: '/missions', name: 'missions', component: MissionsView },
      { path: '/missions/locker', name: 'locker', component: LockerView },
      { path: '/:pathMatch(.*)*', redirect: '/' },
    ],
  })
}
