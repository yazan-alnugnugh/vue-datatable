<template>
    <div class="flex flex-wrap items-center gap-3 py-3">
        <button v-if="canDelete" type="button" :disabled="!hasSelection" @click="$emit('delete')">
            Delete selected
        </button>
        <label v-if="perPage.show !== false">
            Rows per page
            <select :value="pageSize" @change="$emit('size', Number($event.target.value))">
                <option v-for="size in perPage.counts" :key="size" :value="size">{{ size }}</option>
            </select>
        </label>
        <label v-for="filter in selections" :key="filter.label">
            {{ filter.label }}
            <select @change="changeFilter(filter, $event.target.selectedIndex)">
                <option>All</option>
                <option v-for="(row, index) in filter.rows" :key="index">{{ row[filter.column] }}</option>
            </select>
        </label>
    </div>
</template>

<script>
export default {
    props: {
        config: { type: Object, default: () => ({}) },
        perPage: { type: Object, required: true },
        pageSize: { type: Number, required: true },
        filters: { type: Object, required: true },
        hasSelection: Boolean,
    },
    computed: {
        canDelete() {
            return this.config.show !== false && this.config.delete
                && this.config.delete.show !== false && this.config.delete.url;
        },
        selections() {
            const selection = this.filters.selection;
            return selection && selection.show !== false ? selection.data : [];
        },
    },
    methods: {
        changeFilter(filter, index) {
            const row = filter.rows[index - 1];
            const field = (filter.searchColumn || 'id').split('.').pop();
            const value = row ? (row[field] == null ? row.id : row[field]) : '';
            this.$emit('filter', filter, value);
        },
    },
};
</script>
