<script setup>
import {getCategoryItem} from "@/apis/CategoryItem"
import { ref, onMounted } from "vue";
import { useRoute,onBeforeRouteUpdate } from "vue-router";
import {getHomeBanner} from "@/apis/HomeBanner"
import HomeGoodsItem from "../Home/HomeGoodsItem.vue";
const route = useRoute();
const categoryId = ref({});
async function getCategory(id=route.params.id) {
  const res=await getCategoryItem(id)
   categoryId.value = res.data.result;

}
onMounted(() => {
getCategory()
})
//获取banner
const banner=ref([])
async function getBanner(){
  const res=await getHomeBanner({
    distributionSite:2
  })
  banner.value=res.data.result
}
onMounted(()=>{
  getBanner()
})
onBeforeRouteUpdate((to)=>{
  getCategory(to.params.id)
})

</script>

<template>
  <div class="top-category">
    <div class="container m-top-20">
      <!-- 面包屑 -->
      <div class="bread-container">
        <el-breadcrumb separator=">">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item>{{ categoryId.name }}</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      <!-- 轮播图 -->
  <div class="home-banner">
    <el-carousel height="500px">
      <el-carousel-item v-for="item in banner" :key="item.id">
        <img :src="item.imgUrl" alt="">
      </el-carousel-item>
    </el-carousel>
  </div>
      <!-- 分类商品 -->
<div class="sub-list">
  <h3>全部分类</h3>
  <ul>
    <li v-for="i in categoryId.children" :key="i.id">
      <RouterLink to="/">
        <img :src="i.picture" />
        <p>{{ i.name }}</p>
      </RouterLink>
    </li>
  </ul>
</div>
<div class="ref-goods" v-for="item in categoryId.children" :key="item.id">
  <div class="head">
    <h3>- {{ item.name }}-</h3>
  </div>
  <div class="body">
    <HomeGoodsItem v-for="good in item.goods" :goods="good" :key="good.id" />
  </div>
</div>
    </div>
  </div>
</template>


<style scoped lang="scss">
.top-category {
  h3 {
    font-size: 28px;
    color: #666;
    font-weight: normal;
    text-align: center;
    line-height: 100px;
  }

  .sub-list {
    margin-top: 20px;
    background-color: #fff;

    ul {
      display: flex;
      padding: 0 32px;
      flex-wrap: wrap;

      li {
        width: 168px;
        height: 160px;


        a {
          text-align: center;
          display: block;
          font-size: 16px;

          img {
            width: 100px;
            height: 100px;
          }

          p {
            line-height: 40px;
          }

          &:hover {
            color: $xtxColor;
          }
        }
      }
    }
  }

  .ref-goods {
    background-color: #fff;
    margin-top: 20px;
    position: relative;

    .head {
      .xtx-more {
        position: absolute;
        top: 20px;
        right: 20px;
      }

      .tag {
        text-align: center;
        color: #999;
        font-size: 20px;
        position: relative;
        top: -20px;
      }
    }

    .body {
      display: flex;
      justify-content: space-around;
      padding: 0 40px 30px;
    }
  }

  .bread-container {
    padding: 25px 0;
  }
}
.home-banner {
  width: 1240px;
  height: 500px;


  img {
    width: 100%;
    height: 500px;
  }
}
</style>
