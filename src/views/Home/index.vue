<template>
  <div class="container">
    <HomeCategory />
    <HomeBanner></HomeBanner>
  </div>
  <HomeNew></HomeNew>
  <HomeHot></HomeHot>
  <HomeProduct></HomeProduct>
  <HomeGoods></HomeGoods>

</template>
<script setup>
import HomeCategory from './HomeCategory.vue';
import HomeHot from './HomeHot.vue';
import HomeNew from './HomeNew.vue';
import HomeProduct from './HomeProduct.vue';
import HomeBanner from './HomeBanner.vue';
import HomeGoods from './HomeGoods.vue';

</script>
<style>

</style>
