<template>
  <div class="d-flex justify-content-center align-items-center layoutAuth">
    <div class="layoutAuth-content">
      <slot />
    </div>
  </div>
</template>

<script>
export default {
  name: "Login",
  data() {
    return {
      email: "",
      password: "",
      isRemember: false,
      loginImg: loginImg,
    };
  },
  created() {},
  methods: {},
};
</script>

<style lang="scss" scoped>
.layoutAuth {
  background: linear-gradient(72.8deg, #22c1c3 0%, #fdbb2d 99.49%);
  min-height: 100vh;
  width: 100%;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center center;
  padding: 78px 0;
  box-sizing: border-box;
  &-content {
    background-color: #fff;
    border-radius: 15px;
    height: 500px;
    width: 60%;
    @media screen and (max-width: 992px) {
       width: 80%;
    }
  }
}
</style>
