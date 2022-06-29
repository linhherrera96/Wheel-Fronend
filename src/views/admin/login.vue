<template>
  <div class="form-login row h-100">
    <div
      class="form-login-left col-lg-5 h-100 d-flex justify-content-center align-items-center"
    >
      <img src="../../assets/img/login-img.png" class="w-75" />
    </div>
    <div class="form-login-right col-12 col-lg-7 h-100">
      <div class="d-flex justify-content-center align-items-center w-100 h-100">
        <div class="w-75 d-flex flex-column align-items-center">
          <div class="pb-3 d-flex justify-content-center text-center">
            <h4>Đăng nhập Admin</h4>
          </div>
          <div class="w-100 d-flex flex-column my-3">
            <label>Tên tài khoản</label>
            <input
              placeholder="Tên tài khoản"
              v-model="name"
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
            <b-button
              class="px-4 w-100"
              type="submit"
              v-on:keyup.enter="handleSubmit"
              @click="handleSubmit"
              >Đăng nhập</b-button
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// import loginImg from "../../assets/img/login-img.png";
import { Api } from "../../utils/http-common";
export default {
  name: "adminLogin",
  layout: "auth",
  data() {
    return {
      // loginImg,
      name: "",
      password: "",
    };
  },
  created() {
    const tokenAdmin = localStorage.getItem("token_admin");
    const tokenUser = localStorage.getItem("token_user");
    if (tokenAdmin) {
      this.$router.push("/dashboard");
      location.reload();
    } else if (tokenUser) {
      this.$router.push("/");
      location.reload();
    }
  },
  methods: {
    async handleSubmit() {
      this.submitted = true;
      this.submitted = false;
      const data = {
        name: this.name,
        password: this.password,
      };
      await Api.requestServer
        .post("/admin/login", data)
        .then((response) => {
          const { data } = response;
          if (data.success) {
            localStorage.setItem("token_admin", data.data.access_token);
            localStorage.setItem("account_id", data.data.account_id);
            localStorage.setItem("type", data.data.type);
            this.$router.push("/dashboard");
            location.reload();
          } else {
            this.message = data.message;
            setTimeout(() => {
              this.message = "";
            }, 3000);
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },
    toggleShow() {
      this.showPassword = !this.showPassword;
    },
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
