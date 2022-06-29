<template>
  <div>
    <slot />
  </div>
</template>

<script>
export default {
  methods: {
    logout() {
      this.$router.push("/admin/login");
      location.reload();
    },
  },
};
</script>

<style lang="scss" scoped>
.layoutAdmin {
  width: 100vw;
  height: 100%;
  &-header {
    height: 80px;
    background: rgb(77, 162, 223);
    padding: 0 50px;
    color: white;
    font-size: 18px;
    font-weight: 600;
    &-logout {
      cursor: pointer;
    }
  }
  &-main {
    min-height: calc(100vh - 80px);
  }
}
</style>
