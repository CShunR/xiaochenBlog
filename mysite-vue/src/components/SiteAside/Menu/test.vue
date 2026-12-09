<template>
    <div class="container">
        <Menu />
    </div>

</template>

<script>
import Menu from "@/components/Menu"
export default {
    components: {
        Menu
    }
}
</script>

<style>
.container{
    width: 500px;
    height: 600px;
    background: #000;
    border: 2px solid;
    margin: 0 auto;
}
</style>