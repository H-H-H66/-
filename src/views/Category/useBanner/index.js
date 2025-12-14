import { ref,onMounted } from 'vue'
import { getHomeBanner } from '@/apis/HomeBanner'
//封装获取banner数据的函数
export  function useBanner() {
//获取banner
const banner=ref([])
async function getBanner(){
  const res=await getHomeBanner({
    distributionSite:"2"
  })
  banner.value=res.data.result
}
onMounted(()=>{
  getBanner()
})
return {
   banner
}
}
