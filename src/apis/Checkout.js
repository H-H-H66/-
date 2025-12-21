import httpInstance from "@/utils/http";
/**
 * 获取结算信息
 */
export function getCheckout(){
  return httpInstance({
    url:"/member/order/pre"
  })
}

//准备生成订单接口
export function createOrder(data){
  return httpInstance({
    url:"/member/order",
    method:"post",
    data
  })
}

//获取订单详情--支付信息
export function getOrderDetail(id){
  return httpInstance({
    url:`/member/order/${id}`
  })
}
