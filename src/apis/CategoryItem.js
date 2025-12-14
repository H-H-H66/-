import httpInstance from "@/utils/http";
 export function getCategoryItem(id) {
  return httpInstance({
    url:"/category",
    params:{
      id
    }
  })
}
