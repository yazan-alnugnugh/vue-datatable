<template>
    <nav v-if="collection.total > 0" aria-label="Pagination" class="flex flex-wrap items-center gap-3 py-3">
        <button type="button" :disabled="!collection.prev_page_url"
            @click="$emit('page', collection.prev_page_url)">Previous</button>
        <span>{{ collection.from }}–{{ collection.to }} of {{ collection.total }}</span>
        <button v-for="(link, index) in pageLinks" :key="index" type="button"
            :disabled="!link.url || link.active" :aria-current="link.active ? 'page' : null"
            @click="$emit('page', link.url)">{{ link.label }}</button>
        <button type="button" :disabled="!collection.next_page_url"
            @click="$emit('page', collection.next_page_url)">Next</button>
    </nav>
</template>

<script>
export default {
    props: { collection: { type: Object, required: true } },
    computed: {
        pageLinks() {
            return (this.collection.links || []).slice(1, -1);
        },
    },
};
</script>
