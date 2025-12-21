import httpInstance from "@/utils/http";
//封装用户相关的接口
export function useLogin({account, password}) {
  return httpInstance({
    url:"/login",
    method:"post",
    data:{
      account,
      password
    }
  })
}

//封装猜你喜欢接口
export const getLikeListAPI = ({ limit = 4 }) => {
  return httpInstance({
    url:'/goods/relevant',
    params: {
      limit
    }
  })
}
