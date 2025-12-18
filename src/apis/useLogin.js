import httpInstance from "@/utils/http";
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
