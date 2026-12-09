import eventBus from "@/eventBus";
import debounce from "@/utils/debounce.js";
import defaultGif from "@/assets/default.gif";

//页面全部dom+src
let imgs = [];

function setImage(img){

    //一开始默认图片占位
    img.dom.src = defaultGif;
    //视口高度
    const clientHeight = document.documentElement.clientHeight;
    //处理图片,该图片是不是在视口范围内
    const rect = img.dom.getBoundingClientRect();
    //给图片设置一个最小高度，因为会出现图片还没有加载，高度为0的情况
    const height = rect.height || 150;

    if(rect.top >= -height && rect.top <= clientHeight){
        img.dom.src = img.src;
        // console.log(img.src)
        //处理完成后在imgs数组中删除
        imgs = imgs.filter(i =>  i !== img);
    }
}

//希望，调用该函数，就可以设置那些合适的图片
function setImages(){
    for(const img of imgs){
        //处理图片
        setImage(img);
    }
}
function handleScroll(){
    setImages();
}



eventBus.$on("mainScroll", debounce(handleScroll, 50))
export default {
    inserted(el, bindings){
        const img = {
            dom: el,
            src: bindings.value,
        };
        imgs.push(img);
        // 真实图片加载失败（历史图缺失）时回退默认占位图，避免裂图破图标
        el.addEventListener("error", () => {
            el.src = defaultGif;
        });
        //因为我们监听的时滚动事件，第一次进入页面时不运行setImage。所以在bind（只有第一次运行）运行的时候，立即处理它img
        setImage(img);
    },
    //指令所在DOM元素从页面彻底移除时触发，
    unbind(el){
        imgs = imgs.filter(img =>img.dom !== el)
    }
}