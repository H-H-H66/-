import { defineStore } from "pinia";
import { ref } from "vue";
export  const useCarStore = defineStore("CarStore", ()=>{
  // 定义状态
  const CarStoredata = ref([]);
  // 定义方法
  function addCart(detaldataList) {
//添加购物车操作
//已添加过---num+1
//没有---push
const item=CarStoredata.value.find((item)=>{
  detaldataList.skuId===item.skuId
  })

  if(item){
    item.count++
  }
  else{
    CarStoredata.value.push(detaldataList)
  }
  }

  //删除功能
  function deleCart(skuId){
   CarStoredata.value=CarStoredata.value.filter((item)=>{
      return item.skuId!==skuId
    })
  }
  return{
    CarStoredata,
    addCart,
    deleCart
  }
},
{
  persist: true,
})
