<template>
  <div class="home">
    <TestTable msg="Welcome to Your Vue.js App" />
    <div>{{ status }}</div>
    <button @click="setStatus(!status)">change status</button>
  </div>
</template>

<script>
// @ is an alias to /src
import { mapActions, mapGetters } from "vuex";
import TestTable from "@/components/TestTable.vue";

export default {
  name: "Home",
  layout: "main",
  auth: 'admin',
  head() {
    return {
      title: "Home",
    };
  },
  components: {
    TestTable,
  },
  computed: {
    ...mapGetters({
      status: "status",
    }),
  },
  methods: {
    ...mapActions({
      setStatus: "setStatus",
    }),
  },
};
</script>
