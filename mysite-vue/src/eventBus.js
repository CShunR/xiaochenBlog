// /**
//  * 事件总线  
//  * 1.提供监听某个事件的接口
//  * 2.提供取消监听的接口
//  * 3.触发事件的接口。（可以传递数据）
//  * 4.触发事件后自动通知监听者
//  */
// const listeners = {};
// export default {
//     //监听一个事件
//     $on(eventName,handler){
//         if(!listeners[eventName]){
//             listeners[eventName] = new set();
//         }
//         listeners[eventName].add(handler);
//     },
//     //取消监听的接口
//     $off(eventName,handler){
//         if(!listeners[eventName]){
//             return;
//         }
//         listeners[eventName].delete(handler);
//     },
//     //触发事件
//     $emit(eventName, ...args){
//         if(!listeners[eventName]){
//             return;
//         } 
//         for(const handler of listeners[eventName]){
//             handler(...args);
//         }
//     }
// }
import Vue from "vue";
const app = new Vue({});

/**
 * 事件名：mainScroll
 * 含义：主区域滚动条位置变化后触发
 * 参数：
 * ——滚动的dom元素  ,如果时undefined，则dom元素已经注销
 * 
 * 事件名：setMainScroll
 * 含义：当需要设置主区域滚动条位置时触发
 * 参数：
 * ——滚动条高度
 */
Vue.prototype.$bus = app;

//也需要导出，这样就可以在.js中监听
export default app;