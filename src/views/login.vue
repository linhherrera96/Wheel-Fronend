<template>
  <div class="form-login row h-100">
    <div
      class="
        form-login-left
        col-lg-5
        h-100
        d-flex
        justify-content-center
        align-items-center
      "
    >
      <img :src="loginImg" class="w-75" />
    </div>
    <div class="form-login-right col-12 col-lg-7 h-100">
      <div class="d-flex justify-content-center align-items-center w-100 h-100">
        <div class="w-75 d-flex flex-column align-items-center">
          <div class="pb-3 d-flex justify-content-center text-center">
            <h4>Đăng nhập nhà phân phối</h4>
          </div>
          <div class="w-100 d-flex flex-column my-3">
            <label>Tên tài khoản</label>
            <input
              placeholder="Tên tài khoản"
              v-model="username"
              class="form-input p-2"
            />
          </div>
          <div class="w-100 d-flex flex-column mb-3">
            <label>Mật khẩu</label>
            <input
              placeholder="Mật khẩu"
              v-model="password"
              type="password"
              class="form-input p-2"
            />
          </div>
          <div class="w-100">
            <b-button class="px-4 w-100" type="submit">Đăng nhập</b-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import loginImg from "../assets/img/login-img.png";
export default {
  name: "login",
  layout: "auth",
  data() {
    return {
      loginImg,
      username: "",
      password: "",
    };
  },
};
</script>

<style lang="scss" scoped>
.form-login {
  padding: 10px 0 20px;
  .logo {
    img {
      max-width: 222px !important;
    }
  }
  label {
    font-size: 16px;
    color: #333;
  }
  .form-title {
    color: #72777c;
    width: 100%;
    text-align: center;
    font-weight: bolder;
    font-size: 24px;
    margin-bottom: 25px;
    margin-top: 25px;
  }
  input {
    outline: none;
  }
}
@media screen and (max-width: 992px) {
  .form-login-left {
    display: none !important;
  }

}
</style>