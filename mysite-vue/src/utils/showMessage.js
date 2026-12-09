import getComponentRootDom from './getComponentRootDom.js';
import Icon from "@/components/Icon";
import styles from "./showMessage.module.less";
/**
 * 弹出消息
 * @param {String} content 消息内容
 * @param {String} type  消息类型 info——普通消息， error——错误消息，success——成功消息，warn——警告消息
 * @param {Number}  duration 多久后
 * @param {HTMLElement} container 容器消息会显示在容器的正中，如果不传就显示在页面正中
 */
export default function( options={} ){
    const content = options.content || "";
    const type = options.type || "info";
    const duration = options.duration || 2000;
    const container = options.container || document.body;

    //创建消息元素
    const div = document.createElement("div");
    const iconDom = getComponentRootDom(Icon,{
        type,
    });

    // 用 DOM 组装而不是拼接 innerHTML：content 可能来自用户输入（留言/昵称），
    // 直接拼进 innerHTML 会有 XSS 风险
    const iconSpan = document.createElement("span");
    iconSpan.className = styles.icon;
    iconSpan.appendChild(iconDom);          // 插入节点而不是 outerHTML 字符串

    const contentDom = document.createElement("div");
    contentDom.textContent = content;       // 文本化处理，天然转义

    div.appendChild(iconSpan);
    div.appendChild(contentDom);
    //设置样式
    const typeClassName = styles[`message-${type}`];   
    div.className = `${styles.message} ${typeClassName}`;


    //容器的position是否改动过
    if(options.container){
        if(getComputedStyle(container).position === "static"){
            container.style.position = "relative";
        }
    }
    
    container.appendChild(div);

    //强行渲染
    div.clientHeight

    //回归正常位置
    div.style.opacity = 1;
    div.style.transform = `translate(-50%,-50%)`;

    setTimeout(()=>{
        div.style.opacity = 0;
        div.style.transform = `translate(-50%,-50%) translateY(-30px)`;
        div.addEventListener("transitionend", function(){
            div.remove();
            //运行回调函数
            options.callback && options.callback()
        },{once:true})
    },duration)
}