<template>
  <div class="w-100">
    <div class="wrapper clearfix">
      <div class="wheel-title-wr text-center">
        <h2 class="wheel-title">Vòng quay vi diệu</h2>
      </div>
      <div class="wheel-spin-wr">
        <div class="wheel-spin">
          <div
            id="wheel-spin"
            class="wheel-spin-inner wheel-bg"
            :style="`transform: rotate(${wheelDeg}deg); transition-duration: ${duration}s;`"
          >
            <div class="canvas-bg">
              <img
                src="../assets/img/wheel.jpg"
                alt=""
                class="canvas"
                style="
                  display: block;
                  touch-action: none;
                  user-select: none;
                  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
                  width: 496px;
                  height: 496px;
                  cursor: inherit;
                "
              />
            </div>
          </div>
          <div class="wheel-pointer" v-if="!isRotate" @click="checkRotate">
            Quay
          </div>
          <div class="wheel-pointer" v-else @click="onClickRotate">Quay</div>
        </div>
      </div>
    </div>
    <div
      id="statistics"
      class="
        statistics-layout
        w-100
        d-flex
        justify-content-center
        align-items-center
      "
    >
      Bạn có {{ totalTurn }} lượt quay
    </div>
    <div
      id="statistics"
      class="
        statistics-layout
        w-100
        d-flex
        justify-content-center
        align-items-center
      "
    >
      <div
        class="d-flex align-items-center p-3"
        style="border: 3px solid #10bed9; width: 300px"
      >
        <div class="w-60">Mã Khách hàng:</div>
        <b-form-input
          v-model="customer_code"
          style="border: unset; margin-left: 5px"
          class="w-50"
        ></b-form-input>
      </div>
      <div
        class="d-flex align-items-center p-3"
        style="border: 3px solid #10bed9; width: 300px"
      >
        <div class="w-60">Sản lượng mua:</div>
        <b-form-input
          v-model="amount"
          style="border: unset; margin-left: 5px"
          class="w-50"
          maxlength="4"
          @keypress="onlyNumber($event)"
        ></b-form-input>
      </div>
    </div>
    <div
      class="
        statistics-layout
        d-flex
        w-100
        justify-content-center
        align-items-center
      "
    >
      <b-button class="w-60 mx-3" @click="resetInfo">Cài đặt lại</b-button>
      <b-button class="w-60" @click="saveCustomer">Lưu thông tin</b-button>
      <b-button class="w-60 mx-3" @click="logout()">Đăng xuất</b-button>
      <!-- <b-button class="btn btn-primary btn-sm audioStart" @click.prevent="playSound('http://soundbible.com/mp3/Air Plane Ding-SoundBible.com-496729130.mp3')"><span class="fa fa-play-circle-o"></span></b-button> -->
      <audio
        src="http://soundbible.com/mp3/Air Plane Ding-SoundBible.com-496729130.mp3"
        autoplay
      ></audio>
      <audio autoplay>
        <source src="http://soundbible.com/mp3/Air Plane Ding-SoundBible.com-496729130.mp3" type="audio/ogg" />
      </audio>
    </div>
  </div>
</template>
<script src="//cdn.jsdelivr.net/npm/sweetalert2@11"></script>
<script>
// @ is an alias to /src
import img20k from "../assets/img/20k.jpeg";
import img50k from "../assets/img/50k.jpeg";
import img100k from "../assets/img/100k.jpeg";
import img500k from "../assets/img/500k.jpeg";
import img30k from "../assets/img/30k.png";
import imgIP13 from "../assets/img/ip13.png";
import { Api } from "../utils/http-common";
import Swal from "sweetalert2/dist/sweetalert2.js";
import "sweetalert2/src/sweetalert2.scss";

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
      amount: 0,
      customer_code: "",
      isRotate: false,
      duration: 2,
      gift: 1,
      logo: {
        width: 100,
        height: 120,
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Vue.js_Logo_2.svg/2367px-Vue.js_Logo_2.svg.png",
      },
      data: [
        {
          id: 1,
          value: "Gift 1",
          bgColor: "#454444",
          color: "#ffffff",
        },
        {
          id: 2,
          value: "Gift 2",
          bgColor: "#fda12a",
          color: "#ffffff",
        },
        {
          id: 3,
          value: "Gift 3",
          bgColor: "#e0703d",
          color: "#ffffff",
        },
        {
          id: 4,
          value: "Gift 4",
          bgColor: "#454444",
          color: "#ffffff",
        },
        {
          id: 5,
          value: "Gift 5",
          bgColor: "#fda12a",
          color: "#ffffff",
        },
        {
          id: 6,
          value: "Gift 6",
          bgColor: "#e0703d",
          color: "#ffffff",
        },
        {
          id: 7,
          value: "Gift 7",
          bgColor: "#e0703d",
          color: "#ffffff",
        },
      ],
      freeze: false,
      rolling: false,
      wheelDeg: 0,
      prizeNumber: 6,
      img20k,
      img50k,
      img30k,
      img100k,
      img500k,
      imgIP13,
      prizeListOrigin: [
        {
          icon: img20k,
          value: 20,
          name: "20.000",
        },
        {
          icon: img30k,
          value: 30,
          name: "30.000",
        },
        {
          icon: img50k,
          value: 50,
          name: "50.000",
        },
        {
          icon: img100k,
          value: 100,
          name: "100.000",
        },
        {
          icon: img500k,
          value: 500,
          name: "500.000",
        },
        {
          icon: imgIP13,
          value: 0,
          name: "Iphone 13",
        },
      ],
      giftName: "",
      rangeBefore: 0,
      totalTurn: 0,
    };
  },
  created() {
    const token = localStorage.getItem("token_user");
    if (token) {
    } else {
      this.$router.push("/login");
      location.reload();
    }

    var spanCompanies = document.getElementsByClassName("audioStart");
    console.log(spanCompanies);
    spanCompanies.onclick = function () {};
  },
  computed: {
    prizeList() {
      return this.prizeListOrigin.slice(0, this.prizeNumber);
    },
  },
  methods: {
    playSound(sound) {
      if (sound) {
        var audio = new Audio(sound);
        audio.play();
      }
    },

    onlyNumber($event) {
      let keyCode = $event.keyCode ? $event.keyCode : $event.which;
      if (keyCode < 48 || keyCode > 57) {
        $event.preventDefault();
      }
    },

    resetInfo() {
      this.customer_code = "";
      this.amount = 0;
    },

    logout() {
      this.$router.push("/login");
      localStorage.removeItem("token_user");
      location.reload();
    },

    saveCustomer() {
      if (this.customer_code === "") {
        Swal.fire({
          title: "Lỗi!",
          text: "Vui lòng nhập Mã Khách Hàng",
          icon: "warning",
        });
        return;
      }

      if (this.amount < 3) {
        Swal.fire({
          title: "Lỗi!",
          text: "Sản lượng thấp nhất là 3 thùng",
          icon: "warning",
        });
        return;
      }

      if (this.amount % 3 !== 0) {
        Swal.fire({
          title: "Lỗi!",
          text: "Sản lượng phải chia hết cho 3",
          icon: "warning",
        });
        return;
      }

      Swal.fire({
        title: "Thành công!",
        text: "Lưu thành công !\n Quay ngay",
        icon: "success",
      }).then((success) => {
        this.isRotate = true;
        if (success) {
          this.totalTurn = this.amount / 3;
        }
      });
    },

    checkRotate() {
      if (this.customer_code === "") {
        Swal.fire({
          title: "Lỗi!",
          text: "Vui lòng nhập Mã Khách Hàng",
          icon: "warning",
        });
        return;
      }

      if (this.amount < 3) {
        Swal.fire({
          title: "Lỗi!",
          text: "Sản lượng thấp nhất là 3 thùng",
          icon: "warning",
        });
        return;
      }

      if (this.amount % 3 !== 0) {
        Swal.fire({
          title: "Lỗi!",
          text: "Sản lượng phải chia hết cho 3",
          icon: "warning",
        });
        return;
      }

      if (!this.isRotate) {
        Swal.fire({
          title: "Lỗi!",
          text: "Bạn không có lượt quay nào",
          icon: "warning",
        });
        return;
      }
    },

    async onClickRotate() {
      this.playSound();
      this.duration = 2;
      if (this.rolling) {
        return;
      }
      let data = {
        customer_id: this.customer_code,
      };
      await Api.requestServer
        .post("/rewards/random", data)
        .then((response) => {
          let { data } = response;
          if (data.success) {
            const prize = parseInt(data.data.prize);
            const range = parseInt(data.data.range);
            this.roll(prize, range);
          } else {
            setTimeout(() => {
              Swal.fire({
                title: "Thông báo",
                text: data.message,
                icon: "warning",
              });
            }, 1000);
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

    roll(prize, range) {
      this.rolling = true;
      const { wheelDeg, prizeList } = this;

      this.wheelDeg = wheelDeg - (1800 + range);
      this.totalTurn = this.totalTurn - 1;
      if (this.totalTurn <= 0) {
        this.isRotate = false;
        this.totalTurn = 0;
      }
      for (let i = 0; i < this.prizeListOrigin.length; i++) {
        if (prize === this.prizeListOrigin[i].value) {
          this.giftName = this.prizeListOrigin[i].name;
        }
      }
      setTimeout(() => {
        this.rolling = false;
        Swal.fire({
          title: "Sweet!",
          text: "Chúc mừng bạn đã trúng: " + this.giftName + "VNĐ",
          imageUrl:
            "https://cdn2.iconfinder.com/data/icons/emotion-color-line/48/emotion_pixel_perfect_color_line_icons_17-funny-1024.png",
          imageHeight: 200,
          imageAlt: "Custom image",
        });

        this.wheelDeg = 0;
        this.duration = 0;
      }, 3000);
    },
  },
  watch: {
    prizeNumber() {
      this.freeze = true;
      this.wheelDeg = 0;

      setTimeout(() => {
        this.freeze = false;
      }, 0);
    },
  },
};
</script>
<style lang="scss" scoped>
.wrapper {
  max-width: 1140px;
  margin-left: auto !important;
  margin-right: auto !important;
  width: 100%;
  &:before {
    display: table;
    content: " ";
  }
  &:after {
    display: table;
    content: " ";
  }
  .wheel-title {
    background: transparent url("../assets/img/wheel-title.png") no-repeat
      scroll center 0;
    display: inline-block;
    font-size: 47px;
    font-weight: bold;
    margin: 20px auto 0px;
    text-indent: -999em;
    text-transform: uppercase;
    width: 465px;
    position: relative;
    &:after {
      content: "";
      display: block;
      background: transparent url("../assets/img/w-title-bd.png") repeat-x
        scroll center 0;
      height: 17px;
      margin-top: -4px;
    }
  }
  .wheel-description {
    font-size: 12px;
    margin: 0;
    color: white;
  }
  .wheel-spin-wr {
    padding: 30px 0 78px;
    position: relative;
    margin-bottom: 35px;
    &:before {
      background: transparent url("../assets/img/w-left.png") no-repeat scroll 0
        0;
      width: 200px;
      height: 350px;
      top: -20px;
      left: 45px;
      content: "";
      display: block;
      position: absolute;
    }
    &:after {
      background: transparent url("../assets/img/w-right.png") no-repeat scroll
        0 0;
      width: 159px;
      height: 228px;
      top: 20px;
      right: 70px;
      content: "";
      display: block;
      position: absolute;
    }
  }
  .wheel-spin {
    height: 496px;
    margin: 0 auto;
    position: relative;
    width: 496px;
    z-index: 2;
    &:before {
      background: transparent url("../assets/img/wheel-bgt.png") no-repeat
        scroll center 0;
      height: 70px;
      top: -30px;
      width: 100%;
      content: "";
      display: block;
      position: absolute;
      z-index: 0;
    }
    &:after {
      background: transparent url("../assets/img/wheel-bgb.png") no-repeat
        scroll center 0;
      bottom: -78px;
      height: 148px;
      width: 578px;
      left: 50%;
      margin-left: -289px;
      content: "";
      display: block;
      position: absolute;
      z-index: 0;
    }
    .canvas {
      border-radius: 50%;
      max-height: 100%;
      max-width: 100%;
      position: relative;
      z-index: 5;
      border: 1px solid rgba(51, 51, 51, 0);
      // background: transparent url("../assets/img/wheel.png") no-repeat scroll
      //   center 0;
    }
  }
  #wheel-spin-bt {
    display: block;
    width: 80px;
    height: 80px;
    background: transparent;
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: 9;
    margin: -40px 0 0 -40px;
    border-radius: 50%;
    cursor: pointer;
  }
}

.statistics-layout {
  position: relative;
  color: white;
  padding-bottom: 20px;
  &:before {
    background: transparent url("../assets/img/sta-left.png") no-repeat scroll 0
      0;
    content: "";
    display: block;
    height: 100%;
    position: absolute;
    top: 0;
    width: 120px;
    z-index: 0;
    left: 0;
  }
  &:after {
    background: transparent url("../assets/img/sta-left.png") no-repeat scroll 0
      0;
    content: "";
    display: block;
    height: 100%;
    position: absolute;
    top: 0;
    width: 120px;
    z-index: 0;
    right: 0;
    transform: scaleX(-1);
  }
}

.sta {
  border: 3px solid #10bed9;
  border-radius: 20px;
  max-width: 824px;
  margin: 0 auto;
  padding: 0 30px;
  box-shadow: 0 0 12px rgb(16 190 217 / 90%),
    inset 0 0 10px rgb(16 190 217 / 85%);
  -moz-box-shadow: 0 0 12px rgba(16, 190, 217, 0.9),
    inset 0 0 10px rgba(16, 190, 217, 0.85);
  -webkit-box-shadow: 0 0 12px rgb(16 190 217 / 90%),
    inset 0 0 10px rgb(16 190 217 / 85%);
}
.sta-wr {
  padding: 60px 0 65px;
  position: relative;
}
.sta-wr > span:first-child {
  left: 50%;
  margin-left: -280px;
}
.sta-wr > span {
  background-color: #0fbfd9;
  display: block;
  height: 60px;
  position: absolute;
  top: 0;
  width: 2px;
  box-shadow: 0 0 12px rgb(16 190 217 / 90%), 0 0 12px rgb(16 190 217 / 90%);
  -moz-box-shadow: 0 0 12px rgba(16, 190, 217, 0.9),
    0 0 12px rgba(16, 190, 217, 0.9);
  -webkit-box-shadow: 0 0 12px rgb(16 190 217 / 90%),
    0 0 12px rgb(16 190 217 / 90%);
}

.wheel-pointer {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 3;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  color: #ff0000;
  background-color: #ecd211;
  line-height: 80px;
  text-align: center;
  font-size: 20px;
  text-shadow: 0 -1px 1px rgb(0 0 0 / 30%);
  box-shadow: 0 3px 5px rgb(0 0 0 / 30%);
  text-decoration: none;
  z-index: 9999;
  cursor: pointer;

  &::after {
    position: absolute;
    display: block;
    content: "";
    left: 10px;
    top: -46px;
    width: 0;
    height: 0;
    overflow: hidden;
    border-width: 30px;
    border-style: solid;
    border-color: transparent;
    border-bottom-color: #ecd211;
  }
}

.set-wheel-bg {
  transition-duration: 0s;
}

.prize-list {
  width: 100%;
  height: 100%;
  position: relative;
  text-align: center;
}

.prize-item-wrapper {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 300px;
  height: 300px;
}

.prize-item {
  width: 100%;
  height: 100%;
  transform-origin: bottom;

  .prize-name {
    padding: 16px 0;
  }

  .prize-icon {
  }
}
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/* Firefox */
input[type="number"] {
  -moz-appearance: textfield;
}
@media only screen and (max-width: 767px) {
  .wheel-spin-wr {
    padding: 40px 0 78px;
  }
  .wheel-spin {
    margin-top: 20px;
    &:before {
      background-size: 80% !important;
      height: 115px !important;
      top: -40px !important;
    }
    // &:after {
    //   left: 50%;
    //   margin-left: 0;
    //   background-size: 100%;
    //   -webkit-transform: translate(-50%);
    //   transform: translate(-50%);
    //   bottom: -115px;
    //   width: 300px;
    // }
  }
  .wheel-spin-wr {
    &:before {
      display: none !important;
    }
    &:after {
      display: none !important;
    }
  }
  .wheel-pointer {
    width: 50px !important;
    height: 50px !important;
  }
  .statistics-layout {
    &:before {
      display: none;
    }
    &:after {
      display: none;
    }
  }
}

@media only screen and (max-width: 639px) {
  .wheel-spin-wr {
    &:before {
      display: none;
    }
    &:after {
      display: none;
    }
  }
  .wheel-spin {
    height: 400px !important;
    width: 400px !important;
    &:after {
      bottom: -105px !important;
      width: 400px !important;
      left: 50% !important;
      margin-left: 0 !important;
      background-size: 100% !important;
      -webkit-transform: translate(-50%) !important;
      transform: translate(-50%) !important;
    }
  }

  .wheel-title {
    margin: 15px auto 0px !important;
    background-size: 100% !important;
    width: 100% !important;
    &:after {
      display: none !important;
    }
  }
  .canvas {
    width: 280px !important;
    height: 280px !important;
  }

  .wheel-pointer {
    line-height: 50px;
    &:after {
      border-width: 20px;
      top: -60%;
      left: 50%;
      transform: translateX(-50%);
    }
  }
}
@media only screen and (max-width: 479px) {
  .wrapper {
    padding-left: 15px;
    padding-right: 15px;
  }
  .wheel-spin {
    height: 280px !important;
    width: 280px !important;
  }
}
</style>
