<script setup>
import { useRouter } from 'vue-router'
import {userLogin} from "@/stores/useLogin"
const {userInfo, clearUserInfo} = userLogin()
  const router = useRouter()
  function redirect() {
    router.push({path:'/login'})
  }
function UserVip(){
  router.push({path:'/member'})
}
  // 退出登录
  function confirmEvent() {
    clearUserInfo()
    router.push({path:'/login'})
    }
</script>
<template>
  <nav class="app-topnav">
    <div class="container">
      <ul>
        <!-- 登陆后 -->
        <template v-if="userInfo?.token">
            <li><a href="javascript:;"><i class="iconfont icon-user"></i>{{userInfo.nickname}}</a></li>
            <li>
              <el-popconfirm @confirm="confirmEvent" title="确认退出吗?" confirm-button-text="确认" cancel-button-text="取消">
              <template #reference>
               <a href="javascript:;">退出登录</a>
              </template>
              </el-popconfirm>
              </li>
          <li><a href="javascript:;">我的订单</a></li>
          <li><a href="javascript:;" @click="UserVip">会员中心</a></li>
        </template>
        <!-- 登陆前 -->
        <template v-else>
          <li><a href="javascript:;" @click="redirect">请先登录</a></li>
          <li><a href="javascript:;">帮助中心</a></li>
          <li><a href="javascript:;">关于我们</a></li>
        </template>
      </ul>
    </div>
  </nav>
</template>


<style scoped lang="scss">
.app-topnav {
  background: #333;
  ul {
    display: flex;
    height: 53px;
    justify-content: flex-end;
    align-items: center;
    li {
      a {
        padding: 0 15px;
        color: #cdcdcd;
        line-height: 1;
        display: inline-block;

        i {
          font-size: 14px;
          margin-right: 2px;
        }

        &:hover {
          color: $xtxColor;
        }
      }

      ~li {
        a {
          border-left: 2px solid #666;
        }
      }
    }
  }
}
</style>
