<template>
  <div class="d-flex justify-content-center align-items-center layoutMain">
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
  background: #220351 none repeat scroll 0 0;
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
