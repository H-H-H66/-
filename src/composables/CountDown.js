import { computed, ref,onUnmounted } from "vue";
import dayjs from "dayjs";
//封装倒计时逻辑函数
export function useCountDown() {
  //定义倒计时的时间
 const Time = ref(0);
 //定义定时器
   let timer=null
  //定义倒计时状态
  const countDownTime =computed(()=>{
    //格式时间为xx分xx秒
    return dayjs.unix(Time.value).format("mm分ss秒");
  })
  const start=(currentTime)=>{
    //开始倒计时逻辑
    Time.value = currentTime;
    timer = setInterval(() => {
      Time.value--;
    },1000)
  }
  onUnmounted(()=>{
    clearInterval(timer)
  })
  return{
    countDownTime,
    start,
  }
}
