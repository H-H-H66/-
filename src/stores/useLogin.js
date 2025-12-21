import {defineStore} from 'pinia'
import {ref} from 'vue'
import {useLogin} from "@/apis/useLogin"
import {useCarStore} from "./CarStore"
import {mergeCart} from "@/apis/CartList"
import { storeToRefs } from 'pinia'

export const userLogin = defineStore('useLogin', ()=>{
  const {CarStoredata}=storeToRefs(useCarStore())
  //清除用户信息
  const {clearCart,updateCart}=useCarStore()
  //定于管理用户的state
  const userInfo= ref({})
  //定义登录方法
  async function Userlogin({account,password}){
    //调用登录接口
    const res =await useLogin({account,password})
     userInfo.value = res.data.result
     console.log("777777777",userInfo.value)
      //合并购物车
     await mergeCart(CarStoredata.value.map((item)=>{
        return {
          skuId:item.skuId,
          count:item.count,
          selected:item.selected
        }
      }))
      updateCart()
  }
  //清除用户信息
  function clearUserInfo(){
    userInfo.value = {}
    //清除购物车信息
    clearCart()
  }
  return {
    userInfo,
    Userlogin,
    clearUserInfo

  }
},{
  persist: true
})
