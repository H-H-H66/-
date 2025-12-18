import {defineStore} from 'pinia'
import {ref} from 'vue'
import {useLogin} from "@/apis/useLogin"
export const userLogin = defineStore('login', ()=>{
  //定于管理用户的state
  const userInfo= ref(null)
  //定义登录方法
  async function Userlogin({account,password}){
    //调用登录接口
    const result =await useLogin({account,password})
     userInfo.value = result.data.result
  }
  return {
    userInfo,
    Userlogin
  }
})
