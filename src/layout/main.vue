<template>
  <div class="d-flex justify-content-center align-items-center layoutMain">
    <div class="mitom">
      <img src="../assets/img/pho1.png" alt="" />
    </div>
    <div class="mitom1">
      <img src="../assets/img/pho2.png" alt="" />
    </div>
    <div class="mitom2">
      <img src="../assets/img/pho3.png" alt="" />
    </div>
    <slot />
  </div>
</template>

<script>
export default {};
</script>

<style lang="scss">
.layoutMain {
  position: relative;
  min-height: 100vh;
  background: #7a0122 none repeat scroll 0 0;
  // background: transparent url("../assets/img/bg.png") repeat-x scroll 0 0;
  background-repeat: no-repeat;
  background-size: contain;
  &:before {
    background: transparent url("../assets/img/wheel-left.png") repeat-x scroll
      0 0;
    content: "";
    display: block;
    height: 100%;
    position: absolute;
    top: 0;
    width: 245px;
    z-index: 0;
    left: 0;
  }
  &:after {
    background: transparent url("../assets/img/wheel-left.png") no-repeat scroll
      0 0;
    content: "";
    display: block;
    height: 100%;
    position: absolute;
    top: 0;
    width: 245px;
    z-index: 0;
    right: 0;
    transform: scaleX(-1);
  }

  .mitom {
    position: absolute;
    bottom: 188px;
    right: 51%;
    // transform: translateX(-50%);
    z-index: 100;
    // transform: rotate(350deg);
    img {
      width: 200px;
      height: 200px;
    }
  }
  .mitom1 {
    position: absolute;
    bottom: 188px;
    left: 51%;
    // transform: translateX(-50%);
    z-index: 100;
    // transform: rotate(350deg);
    img {
      width: 200px;
      height: 200px;
    }
  }
  .mitom2 {
    position: absolute;
    bottom: 195px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 100;
    // transform: rotate(350deg);
    img {
      width: 200px;
      height: 180px;
      transform: scale(1.5);
    }
  }
  @media only screen and (max-width: 479px) {
    .mitom {
      bottom: 320px;
      // right: 54%;
      img {
        width: 160px;
        height: 160px;
      }
    }
    .mitom1 {
      bottom: 320px;
      left: 50%;
      img {
        width: 160px;
        height: 160px;
      }
    }
    .mitom2 {
      bottom: 320px;
      img {
        width: 160px;
        height: 160px;
      }
    }
  }
}
@media only screen and (max-width: 767px) {
  .layoutMain {
    &:before {
      display: none;
    }
    &:after {
      display: none;
    }
  }
}
</style>
