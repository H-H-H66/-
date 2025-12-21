import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login/index.vue'
import Layout from '@/views/Layout/index.vue'
import Home from '@/views/Home/index.vue'
import Category from '@/views/Category/index.vue'
import SubCategory from '@/views/SubCategory/index.vue'
import Detail from '@/views/Detail/index.vue'
import CartList from "@/views/CartList/index.vue"
import Checkout from "@/views/Checkout/index.vue"
import Payment from "@/views/Payment/index.vue"
import PayBack from "@/views/Payment/PayBack.vue"
import MemberCenter from "@/views/MemberCenter/index.vue"
import Myorder  from '@/views/MemberCenter/components/Myorder.vue'
import PersonalCenter from '@/views/MemberCenter/components/PersonalCenter.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
    path:"/",
    component:Layout,
    children:[
      {
        path:"",
        component:Home
      },
      {
        path:"category/:id",
        component:Category
      },
      {
        path:"category/sub/:id",
        component:SubCategory
      },
      {
        path:"detail/:id",
        component:Detail
      },
      {
        path:"cartlist",
        component:CartList
      },
      {
        path:"checkout",
        component:Checkout
      },
      {
        path:"payment",
        component:Payment
      },
      {
        path:"paycallback",
        component:PayBack
      },
      {
        path:"member",
        component:MemberCenter,
        children:[
          {
            path:"user",
            component:PersonalCenter,
          },
          {
            path:"order",
            component:Myorder,
          }
        ]
      }



    ]
    },
    {
      path: '/login',
      component: Login
    }
  ],
  //配置路由滚动行为
  scrollBehavior(){
    return{
      top:0,
      behavior:"smooth"
    }
  }
})

export default router
