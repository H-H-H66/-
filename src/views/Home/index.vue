<template>
  <div class="container">
    <HomeCategory />
    <HomeBanner></HomeBanner>
  </div>
  <HomeNew></HomeNew>
  <HomeHot></HomeHot>
  <HomeProduct></HomeProduct>
</template>
<script setup>
import HomeCategory from './HomeCategory.vue';
import HomeHot from './HomeHot.vue';
import HomeNew from './HomeNew.vue';
import HomeProduct from './HomeProduct.vue';
import HomeBanner from './HomeBanner.vue';
</script>
<style>
.container {
  width:1290px;
  margin:0 auto;
  
}
</style>
