<template>
  <div class="wheel-wrapper">
    <div class="wheel-pointer" @click="onClickRotate">Quay</div>
    <div
      class="wheel-bg"
      :style="`transform: rotate(${wheelDeg}deg)`"
    >
      <div class="prize-list">
        <div
          class="prize-item-wrapper"
          v-for="(item, index) in prizeList"
          :key="index"
        >
          <div
            class="prize-item"
            :style="`transform: rotate(${(360 / prizeList.length) * index}deg) ; border: 1px solid red`"
          >
            <div class="prize-name">
              {{ item.name }}
            </div>
            <div class="prize-icon">
              <img :src="item.icon" style="width: 50px" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// @ is an alias to /src
import { mapActions, mapGetters } from "vuex";
import img20k from "../assets/img/20k.jpeg";
import img50k from "../assets/img/50k.jpeg";
import img100k from "../assets/img/100k.jpeg";
import img500k from "../assets/img/500k.jpeg";
import img30k from "../assets/img/30k.png";
import imgIP13 from "../assets/img/ip13.png";
import { Api } from "../utils/http-common";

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
    };
  },
  computed: {
    prizeList() {
      return this.prizeListOrigin.slice(0, this.prizeNumber);
    },
  },
  methods: {
    async onClickRotate() {
    const a = document.getElementsByClassName("wheel-bg")[0];
    a.classList.remove("set-wheel-bg");
      if (this.rolling) {
        return;
      }
      // const result = Math.floor(Math.random() * this.prizeList.length);
      // this.roll(result);

      await Api.requestServer
        .get("/rewards/random")
        .then((response) => {
          const { data } = response;
          if (data.success) {
            const prize = parseInt(data.data.prize);
            const range = parseInt(data.data.range);
            this.roll(prize, range);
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
    roll(prize, range) {
      this.rolling = true;
      const { wheelDeg, prizeList } = this;

      this.wheelDeg =
        wheelDeg -
        wheelDeg % 360 +
        6 * 360 +
        (360 - 360 / range);
              for (let i = 0; i < this.prizeListOrigin.length; i++) {
        if (prize === this.prizeListOrigin[i].value) {
          this.giftName = this.prizeListOrigin[i].name
        }
      }
      setTimeout(() => {
        this.rolling = false;
        alert("Chúc mừng bạn đã trúng:" + this.giftName + "VNĐ");
        const a = document.getElementsByClassName("wheel-bg")[0];
        a.classList.add("set-wheel-bg");
        this.wheelDeg = 0
      }, 4500);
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
html {
  background: #dd7c7d;
}

.wheel-wrapper {
  width: 300px;
  height: 300px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.wheel-pointer {
  width: 60px;
  height: 60px;
  border-radius: 1000px;
  background: yellow;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  line-height: 60px;
  z-index: 10;
  cursor: pointer;

  &::after {
    content: "";
    position: absolute;
    top: -32px;
    left: 50%;
    border-width: 0 8px 40px;
    border-style: solid;
    border-color: transparent transparent yellow;
    transform: translateX(-50%);
  }
}
.wheel-bg {
  width: 100%;
  height: 100%;
  border-radius: 1000px;
  overflow: hidden;
  transition: transform 4s ease-in-out;
  background: #7eef97;

  &.freeze {
    transition: none;
    background: red;
  }
}

.set-wheel-bg {
  transition: transform 0s ease-in-out;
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
  width: 150px;
  height: 150px;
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
</style>
