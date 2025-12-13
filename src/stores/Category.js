import { defineStore } from "pinia";
import { ref } from "vue";
import { getCategory } from "@/apis/Category";
export const useCounterStore=defineStore("Category",()=>{
   let categoryList=ref([])
   async function getCategoryList(){
    const res=await getCategory()
   categoryList.value=res.data.result
   }
   return {
    categoryList,
    getCategoryList
   }
})
