<template>
  <div class="container">
    <HomeCategory />
    <HomeBanner></HomeBanner>
  </div>
  <HomeNew></HomeNew>
  <HomeHot></HomeHot>
  <HomeProduct></HomeProduct>
  <HomeGoods title="新鲜好物" subTitle="新鲜好物 好多商品">
    <div>
      <h4>我是新鲜好物啊</h4>
    </div>
  </HomeGoods>
  <HomeGoods title="人气推荐" subTitle="人气推荐 好多商品">
    <div>
      <h4>我是人气推荐啊</h4>
    </div>
  </HomeGoods>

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
