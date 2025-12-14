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
//人气推荐
export function getHomeCategory() {
return httpInstance({
  url:"/home/hot"
})
}
