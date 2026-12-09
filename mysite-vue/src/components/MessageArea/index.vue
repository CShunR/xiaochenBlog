<template>
  <div class="message-area-container">
    <DataForm v-on="$listeners"/>
    <h3>
        {{title}}
        <span>{{subTitle}}</span>
    </h3>
    <DataList :list="list"/>
    <div v-loading="isListLoading" class="loading"></div>
  </div> 
</template>

<script>
import DataForm from './DataForm.vue';
import DataList from './DataLlist.vue';

export default {
    components: {
        DataForm,
        DataList
    },
    props: {
        title: {
            type: String,
            default: ""
        },
        subTitle: {
            type: String,
            default: "",
        },
        list: {
            type: Array,
            default: () => [],
        },
        isListLoading: {
            type: Boolean,
            default: false
        }
    }
}
</script>
<style lang="less" scoped>
.loading {
  position: relative;
  height: 100px;
}
</style>