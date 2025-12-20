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

//删除-购物车商品
export function deleteCartList(ids) {
  return httpInstance({
    url:"/member/cart",
    method:"delete",
    data:{
      ids
    }
  })
}

//用户登录时合并购物车
export function mergeCart(data) {
return httpInstance({
  url:"/member/cart/merge",
  method:"post",
  data
})
}
