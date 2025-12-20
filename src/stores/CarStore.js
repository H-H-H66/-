import { defineStore } from "pinia";
import { computed, ref } from "vue";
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
//单选框
  function selectCart(skuId,selected){
   CarStoredata.value.find((item)=>{
        if(item.skuId===skuId){
          item.selected=selected
        }
      })
  }

  //计算商品价格功能
  //总数
  const CountData=computed(()=>{
   return CarStoredata.value.reduce((a,c)=>{
      return a+c.count
    },0)
  })
  //总价格
  const PriceData=computed(()=>{
    return CarStoredata.value.reduce((a,c)=>{
      return a+c.price*c.count
    },0)
  })

  //全选或全不选
  const selectAll=computed(()=>{
    return CarStoredata.value.every((item)=>{
      return item.selected===true
    })
  })

  function Allselects(selected){
  CarStoredata.value.forEach((item)=>{
      return item.selected=selected
    })
  }

//勾选的数量
const selectCount=computed(()=>{
  return CarStoredata.value.filter((item)=>{
    return item.selected}).reduce((a,c)=>{
      return a+c.count
    },0)
})
//商品价格的和并
const selectPrice=computed(()=>{
  return CarStoredata.value.filter((item)=>{
    return item.selected}).reduce((a,c)=>{
      return a+c.price*c.count
  },0)
})

  return{
    CarStoredata,
    addCart,
    deleCart,
    CountData,
    PriceData,
    selectCart,
    selectAll,
    Allselects,
    selectCount,
    selectPrice
  }
},
{
  persist: true,
})
