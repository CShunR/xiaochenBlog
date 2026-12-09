import loadingUrl from "@/assets/loading.svg";
import styles from "./loading.module.less";
//到处指令的配置对象

//得到el中的loading效果的img元素
function isExists(el){
    return el.querySelector("img[data-role=loading]");
}


function createloadingImg(){
    const img = document.createElement("img");
    img.dataset.role = "loading";
    img.src = loadingUrl
    img.className = styles.loading;
    return img
}

export default function(el, binding){
    const curImg = isExists(el);
    if(binding.value){
        //因为el和binding的原因这里面会运行俩次
        if(!curImg){
            const img= createloadingImg();
            el.appendChild(img);
        }
    }else{
        if(curImg){
            curImg.remove();
        }
    }
}