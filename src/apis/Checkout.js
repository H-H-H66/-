import httpInstance from "@/utils/http";
export function getCheckout(){
  return httpInstance({
    url:"/member/order/pre"
  })
}
