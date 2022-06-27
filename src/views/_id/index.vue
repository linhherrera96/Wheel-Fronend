<template>
  <div class="home">
    <TestTable msg="Welcome to Your Vue.js App" />
    <div>{{ id }}</div>
    <b-button @click="setStatus(!status)">change status</b-button>
  </div>
</template>

<script>
// @ is an alias to /src
import { mapActions, mapGetters } from "vuex";
import TestTable from "@/components/TestTable.vue";

export default {
  name: "TestParam",
  layout: "main",
  head() {
    return {
      title: "TestParam",
    };
  },
  data() {
    return {
      id: this.$route.params.id
    }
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
