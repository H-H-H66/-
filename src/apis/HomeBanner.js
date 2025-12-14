import httpInstance from "@/utils/http";
export function getHomeBanner() {
  return httpInstance({
    url:"/home/banner"
  })
}


export function getHomeGoods() {
  return httpInstance({
    url:"/home/new",
  })
}
