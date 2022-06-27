<template>
  <div class="home">
    <TestTable msg="Welcome to Your Vue.js App" />
  </div>
</template>

<script>
// @ is an alias to /src
import { mapActions, mapGetters } from "vuex";

export default {
  name: "Home",
  layout: "main",
  auth: "user",
  head() {
    return {
      title: "Home",
    };
  },
  data() {
    return {
      testENV: process.env.VUE_APP_ROOT_API,
    };
  },
  computed: {
    ...mapGetters({
      status: "status",
    }),
  },
  created() {
    this.testENV = process.env.VUE_APP_ROOT_API;
  },
  methods: {
    ...mapActions({
      setStatus: "setStatus",
    }),
  },
};
</script>
