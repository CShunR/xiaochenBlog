<template>
  <div>
    <RightList :list="list" @select="handleSelect"/>
  </div>
</template>

<script>
import RightList from './components/RightList.vue';
export default {
  components: {
    RightList
  },
  data(){
    return {
      list: [
        {name:"小陈",isSelect:true,children: [
          {name:"小黄",isSelect:false},
          {name:"小兆",isSelect:false},
          {name:"小恩",isSelect:false,children: [
            {name:"小zhou",isSelect:false},
            {name:"xiaochen",isSelect:false},
            {name:"小chen",isSelect:false}
          ]},
        ]},
        {name:"小轴",isSelect:false},
        {name:"小网",isSelect:false},
      ]
    }
  },
  methods: {
    handleSelect(item){
          console.log(item)
    }
  }
}
</script>

<style>

</style>