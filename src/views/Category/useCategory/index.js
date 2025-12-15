import { ref, onMounted } from "vue";
import {getCategoryItem} from "@/apis/CategoryItem"
import { useRoute,onBeforeRouteUpdate } from "vue-router";
//封装分类数据
export function useCategory() {
const route = useRoute();
const categoryId = ref({});
  async function getCategory(id=route.params.id) {
  const res=await getCategoryItem(id)
   categoryId.value = res.data.result;
   console.log(categoryId.value)
}
onMounted(() => {
getCategory()
})
onBeforeRouteUpdate((to)=>{
  getCategory(to.params.id)
})
return{
  categoryId
}
}
