<template>
  <div class="home">
    <TestTable msg="Welcome to Your Vue.js App" />
    <div>{{ status }}</div>
    <div>{{ testENV }}</div>
    <b-button @click="setStatus(!status)">change status</b-button>
  </div>
</template>

<script>
// @ is an alias to /src
import { mapActions, mapGetters } from "vuex";
import TestTable from "@/components/TestTable.vue";

export default {
  name: "Home",
  layout: "main",
  auth: 'user',
  head() {
    return {
      title: "Home",
    };
  },
  components: {
    TestTable,
  },
  data() {
    return {
      testENV: process.env.VUE_APP_ROOT_API
    }
  },
  computed: {
    ...mapGetters({
      status: "status",
    }),
  },
  created() {
    this.testENV = process.env.VUE_APP_ROOT_API
  },
  methods: {
    ...mapActions({
      setStatus: "setStatus",
    }),
  },
};
</script>
