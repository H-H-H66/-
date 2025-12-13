<template>
  <div>
    <LayoutFixed></LayoutFixed>
    <LayoutHeader></LayoutHeader>
    <LayoutNav></LayoutNav>
    <RouterView></RouterView>
    <LayoutFooter></LayoutFooter>
  </div>
</template>
<script setup>
import LayoutFixed from './components/LayoutFixed.vue';
import LayoutFooter from './components/LayoutFooter.vue';
import LayoutHeader from './components/LayoutHeader.vue';
import LayoutNav from './components/LayoutNav.vue';
</script>
<style>

</style>
