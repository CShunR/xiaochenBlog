<template>
  <div class="app">
    <Empty />
  </div>
</template>
<script>
import Empty from "./components/Empty";
export default {
  components: {
    Empty
  }
}
</script>

<style>
.app{
  width: 600px;
  height: 600px;
  margin: 0 auto;
  position: relative;
  border: 1px solid #000;
}
</style>

