import { defineStore } from "pinia";
import { computed, ref } from "vue";
import {userLogin} from "./useLogin"
import {getCartList,addCartList,deleteCartList} from "@/apis/CartList"
export  const useCarStore = defineStore("CarStore", ()=>{
  //是否由登录状态决定
  const userToken=userLogin()
  const isLogin=computed(()=>{
    return userToken.userInfo.token
  })

  // 定义状态
  const CarStoredata = ref([]);
  // 定义方法
async function addCart(detaldataList) {
  const {skuId,count}=detaldataList
  //登录状态
if(isLogin.value){
  //登录之后加入购物车
   await addCartList({skuId,count})
   //重新获取购物车数据
  updateCart()
}else{
//未登录状态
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

}

//删除功能
async function deleCart(skuId){
if(isLogin.value){
  await deleteCartList([skuId])
  updateCart()
}else{
   CarStoredata.value=CarStoredata.value.filter((item)=>{
      return item.skuId!==skuId
    })
  }
}
//封装更新购物车数据
async function updateCart(){
  const res=await getCartList()
   CarStoredata.value=res.data.result
}
//退出登录清除购物车
function clearCart(){
  CarStoredata.value=[]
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
    selectPrice,
    clearCart,
    updateCart
  }
},
{
  persist: true,
})
