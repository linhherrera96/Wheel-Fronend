<template>
  <div class="home">
    <div class="rule">
      <div class="rule__content">
        <div class="rule__color color-1"></div>
        <div class="d-flex flex-column">
          <div class="rule__text rule__text1">1 THẺ CÀO 20k</div>
          <div class="rule__text">Số lượng: 27600 giải</div>
        </div>
      </div>
      <div class="rule__content">
        <div class="rule__color color-2"></div>
        <div class="d-flex flex-column">
          <div class="rule__text rule__text1">1 THẺ CÀO 30k</div>
          <div class="rule__text">Số lượng: 27600 giải</div>
        </div>
      </div>
      <div class="rule__content">
        <div class="rule__color color-3"></div>
        <div class="d-flex flex-column">
          <div class="rule__text rule__text1">1 THẺ CÀO 50K</div>
          <div class="rule__text">Số lượng: 27600 giải</div>
        </div>
      </div>
      <div class="rule__content">
        <div class="rule__color color-4"></div>
        <div class="d-flex flex-column">
          <div class="rule__text rule__text1">1 THẺ CÀO 100K</div>
          <div class="rule__text">Số lượng: 27600 giải</div>
        </div>
      </div>
      <div class="rule__content">
        <div class="rule__color color-5"></div>
        <div class="d-flex flex-column">
          <div class="rule__text rule__text1">1 THẺ CÀO 500K</div>
          <div class="rule__text">Số lượng: 27600 giải</div>
        </div>
      </div>
      <div class="rule__content">
        <div class="rule__color color-6"></div>
        <div class="d-flex flex-column">
          <div class="rule__text rule__text1">1 IPHONE 13</div>
          <div class="rule__text">Số lượng: 3 giải</div>
        </div>
      </div>
    </div>
    <div class="wheel">
      <div class="wheel__inner">
        <div class="wheel__sec"><div class="test">sss</div></div>
        <div class="wheel__sec"></div>
        <div class="wheel__sec"></div>
        <div class="wheel__sec"></div>
        <div class="wheel__sec"></div>
        <div class="wheel__sec"></div>
      </div>
      <div class="wheel__arrow">
        <button class="wheel__button">QUAY</button>
      </div>
      <div class="my-4 text-center">Số lượt quay còn lại: 1</div>
    </div>

    <div class="popup">
      <div class="popup__container">
        <div class="popup__emotion">
          <i class="fas fa-meh"></i>
        </div>
        <p class="popup__note"></p>
      </div>
    </div>
    <div class="congratulation">
      <div class="congratulation__container">
        <div class="congratulation__close">
          <i class="fas fa-times"></i>
        </div>
        <div class="congratulation__emotion">
          <i class="fas fa-smile"></i>
        </div>
        <p class="congratulation__note">CHÚC MỪNG BẠN ĐÃ TRÚNG 1 NHÀ LẦU</p>
      </div>
    </div>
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
    // setTurn() {
    //   var value = 0;
    //   var countClicked = 0;
    //   var clicked = false;
    // },
  },
};
</script>
<style lang="scss" scoped>
.home {
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: "Open sans", sans-serif;
}
.rule {
  margin: 0 50px;
  &__content {
    display: flex;
  }
  &__color {
    width: 50px;
    height: 50px;
    margin: 0 20px 20px 0;
  }
  &__text1 {
    font-weight: 700;
  }
  .color-1 {
    background-color: #16a085;
  }
  .color-2 {
    background-color: #2980b9;
  }
  .color-3 {
    background-color: #34495e;
  }
  .color-4 {
    background-color: #f39c12;
  }
  .color-5 {
    background-color: #d35400;
  }
  .color-6 {
    background-color: #c0392b;
  }
}

.wheel {
  width: 312px;
  height: 312px;
  border-radius: 50%;
  border: solid 6px #fff;
  box-shadow: 0 4px 9px 0 rgba(0, 0, 0, 0.1);
  position: relative;
  &__inner {
    width: 300px;
    height: 300px;
    border-radius: 50%;
    position: relative;
    overflow: hidden;
    transition: cubic-bezier(0.19, 1, 0.22, 1) 5s;
  }
  &__sec {
    position: absolute;
    top: 0;
    left: 62px;
    width: 0;
    height: 0;
    border: solid;
    border-width: 150px 88px 0;
    border-color: transparent;
    transform-origin: 50% 100%;
    &:nth-child(1) {
      border-top-color: #16a085;
    }
    &:nth-child(2) {
      border-top-color: #2980b9;
      transform: rotate(60deg);
    }
    &:nth-child(3) {
      border-top-color: #34495e;
      transform: rotate(120deg);
    }
    &:nth-child(4) {
      border-top-color: #f39c12;
      transform: rotate(180deg);
    }
    &:nth-child(5) {
      border-top-color: #d35400;
      transform: rotate(240deg);
    }
    &:nth-child(6) {
      border-top-color: #c0392b;
      transform: rotate(300deg);
    }
  }
  &__text {
    margin: 70px 0 0 70px;
  }
  &__arrow {
    width: 70px;
    height: 70px;
    background: #fff;
    position: absolute;
    top: 121px;
    left: 115px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: "Open sans", sans-serif;
    &::after {
      content: "";
      position: absolute;
      width: 0;
      height: 0;
      border: solid;
      border-width: 0 10px 20px;
      border-color: transparent;
      border-bottom-color: #fff;
      top: -15px;
      left: 25px;
    }
  }
  &__button {
    width: 60px;
    height: 60px;
    background-color: lightgray;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    transition: 0.3s;
    font-weight: 600;
    font-size: 18px;
    &:hover {
      color: #27ae60;
    }
    &:active {
      border: solid 3px rgba(0, 0, 0, 0.1);
      font-size: 15px;
    }
  }
}

.popup {
  position: fixed;
  width: 30vw;
  top: 0;
  left: 50%;
  transform: translate(-50%, -110%);
  background: #fff;
  box-shadow: 0 4px 9px 0 rgba($color: #000000, $alpha: 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px 20px;
  transition: all 0.5s;
  opacity: 0;
  &.active {
    transform: translate(-50%, 0);
    opacity: 1;
  }
  &__emotion {
    color: #f39c12;
    text-align: center;
    font-size: 30px;
    margin: 0 0 25px 0;
  }
  &__note {
    text-align: center;
  }
}

.congratulation {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba($color: #000000, $alpha: 0.2);
  display: none;
  &__container {
    width: 40vw;
    padding: 30px;
    background-color: #fff;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  &__close {
    position: absolute;
    top: 10px;
    right: 10px;
    color: #c0392b;
    cursor: pointer;
    transition: all 0.5s;
    &:hover {
      transform: rotate(360deg);
    }
  }
  &__emotion {
    color: #f39c12;
    text-align: center;
    margin: 0 0 20px 0;
  }
  &__note {
    text-align: center;
  }
}
</style>
