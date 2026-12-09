<template>

    <div class="container">
        <SiteAside></SiteAside>
    </div>
</template>

<script>
import SiteAside from "@/components/SiteAside"
export default {
    components: {
        SiteAside
    }
}
</script>

<style>
.container{
    width: 250px;
    height: 600px;
    border: 2px solid;
    margin: 0 auto;
}
</style>