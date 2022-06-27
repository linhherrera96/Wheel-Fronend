import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    status: false,
  },
  getters: {
    status: (state) => state.status,
  },
  mutations: {
    // Setters
    set(state, [variable, value]) {
      state[variable] = value
    },
  },
  actions: {
    setStatus({ commit }, data) {
      commit("set", ["status", data])
    },
  },
})
