import httpInstance from "@/utils/http";
//获取-购物车列表
export function getCartList() {
  return httpInstance({
    url: "/member/cart"
  })
}

//加入-购物车
export function addCartList({skuId,count}) {
return httpInstance({
  url:"/member/cart",
  method:"post",
  data:{
    skuId,
    count
  }
})
}
