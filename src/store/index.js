import Vue from "vue";
import Vuex from "vuex";
import { Api } from "../utils/http-common";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    status: false,
    listHistory: [],
  },
  getters: {
    status: (state) => state.status,
    listHistory: (state) => state.listHistory,
  },
  mutations: {
    // Setters
    set(state, [variable, value]) {
      state[variable] = value;
    },
  },
  actions: {
    setStatus({ commit }, data) {
      commit("set", ["status", data]);
    },

    getListHistoryAll({ commit }) {
      Api.requestServer1
        .get(`admin/reward-histories/list?per_page=100`)
        .then((response) => {
          const { data } = response;
          if (data.success) {
            commit("set", ["listHistory", data.data]);
          }
        })
        .catch((error) => {});
    },
    getListHistory({ commit }, request) {
      const customer_id = request.customer_id;
      const distributor = request.distributor;
      const user_name = request.user_name;
      const page = request.page;
      const per_page = request.per_page;
      console.log(request)
      Api.requestServer1
        .get(
          `admin/reward-histories/list?customer_id=${customer_id}&distributor=${distributor}&user_name=${user_name}&page=${page}&per_page=${per_page}`
        )
        .then((response) => {
          const { data } = response;
          if (data.success) {
            commit("set", ["listHistory", data.data]);
          }
        })
        .catch((error) => {});
    },
  },
});
