//把components组件里面进行全局化注册
import Imageindex from "@/components/imageList/Imageindex.vue"
import Sku from "@/components/XtxSku/index.vue"


export  const MYcomponents={
  install(app){
    app.component("XtsImageindex",Imageindex)
    app.component("XtsSku",Sku)
  }
}


