<template>
  <div>
    <LayoutFixed></LayoutFixed>
     <LayoutNav></LayoutNav>
    <LayoutHeader></LayoutHeader>
    <RouterView></RouterView>
    <LayoutFooter></LayoutFooter>
  </div>
</template>
<script setup>
import {useCounterStore} from "@/stores/Category"
import LayoutFixed from './components/LayoutFixed.vue';
import LayoutFooter from './components/LayoutFooter.vue';
import LayoutHeader from './components/LayoutHeader.vue';
import LayoutNav from './components/LayoutNav.vue';
import { onMounted } from 'vue';
const categoryStore=useCounterStore()
onMounted(() => {
  categoryStore.getCategoryList()
})

</script>
<style>

</style>
