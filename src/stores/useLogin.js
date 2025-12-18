import {defineStore} from 'pinia'
import {ref} from 'vue'
import {useLogin} from "@/apis/useLogin"
export const userLogin = defineStore('useLogin', ()=>{
  //定于管理用户的state
  const userInfo= ref(null)
  //定义登录方法
  async function Userlogin({account,password}){
    //调用登录接口
    const res =await useLogin({account,password})
     userInfo.value = res.data.result
     console.log(res.data)
  }
  return {
    userInfo,
    Userlogin

  }
},{
  persist: true
})
