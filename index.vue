<template>
    <div class="flex flex-col">
        <p v-if="message" role="status">{{ message }}</p>
        <label v-if="!config.search || config.search.show !== false">
            Search <input type="search" :value="requests.search" @input="search($event.target.value)">
        </label>
        <tool-bar :config="config.toolbar" :per-page="perPage" :page-size="requests.perPage"
            :filters="filters" :has-selection="selectedList.length > 0"
            @size="changeSize" @filter="changeFilter" @delete="deleteSelected" />
        <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200" :aria-busy="loading ? 'true' : 'false'">
                <thead>
                    <tr>
                        <th scope="col">
                            <label><input type="checkbox" :checked="allSelected" @change="selectAll"> Select all</label>
                        </th>
                        <th v-for="column in visibleColumns" :key="column.column" scope="col">
                            <button v-if="column.sort && column.sort.sortable !== false" type="button"
                                @click="changeSort(column)">{{ column.label }} {{ sortIndicator(column) }}</button>
                            <template v-else>{{ column.label }}</template>
                        </th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody @click="handleRowAction">
                    <tr v-for="row in collection.data" :key="row.id">
                        <td><input v-model="selectedList" :value="row.id" type="checkbox" :aria-label="'Select row ' + row.id"></td>
                        <td v-for="column in visibleColumns" :key="column.column">{{ row[column.column] }}</td>
                        <td>
                            <slot name="actions" :row="row">
                                <span v-for="(action, index) in row.action" :key="index">
                                    <span v-if="action[1]" v-html="action[0]"></span>
                                </span>
                            </slot>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        <pagination :collection="collection" @page="load" />
    </div>
</template>

<script>
import axios from 'axios';
import Pagination from './Pagination.vue';
import ToolBar from './ToolBar.vue';
import { nextSort, filterValue } from './src/request.mjs';

export default {
    name: 'DataTable',
    components: { Pagination, ToolBar },
    props: {
        config: { type: Object, default: () => ({ url: '/' }) },
        perPage: { type: Object, default: () => ({ counts: [10, 25, 50, 100, 250] }) },
        filters: { type: Object, default: () => ({}) },
        columns: { type: Array, default: () => [] },
    },
    data() {
        return {
            requests: {
                search: '', perPage: (this.perPage.counts || [10])[0] || 10, sort: {}, select: {}, relations: {},
            },
            collection: { data: [] },
            selectedList: [],
            message: '',
            requestId: 0,
            searchTimer: null,
            loading: false,
            deleting: false,
        };
    },
    computed: {
        visibleColumns() {
            return this.columns.filter(column => column.show !== false);
        },
        allSelected() {
            return this.collection.data.length > 0 && this.collection.data.every(row => this.selectedList.includes(row.id));
        },
    },
    mounted() {
        this.load();
    },
    beforeDestroy() {
        clearTimeout(this.searchTimer);
        this.requestId++;
    },
    methods: {
        async load(url = this.config.url || '/') {
            clearTimeout(this.searchTimer);
            const requestId = ++this.requestId;
            this.loading = true;
            try {
                const { data } = await axios.post(url, this.requests);
                if (requestId !== this.requestId) return;
                if (!data.collection || !Array.isArray(data.collection.data)) {
                    throw new Error('Expected a paginated collection.');
                }
                this.collection = data.collection;
                this.selectedList = [];
            } catch (error) {
                if (requestId !== this.requestId) return;
                this.message = 'Could not load the table.';
                this.$emit('load-error', error);
            } finally {
                if (requestId === this.requestId) this.loading = false;
            }
        },
        search(value) {
            this.requests.search = value;
            clearTimeout(this.searchTimer);
            this.requestId++;
            this.searchTimer = setTimeout(() => this.load(), 250);
        },
        changeSize(value) {
            this.requests.perPage = value;
            this.load();
        },
        changeSort(column) {
            this.requests.sort = nextSort(column, this.requests.sort);
            this.load();
        },
        sortIndicator(column) {
            const { column: key, sortDir } = this.requests.sort;
            if (key !== (column.sort.sortColumn || column.column)) return '';
            return sortDir === 'asc' ? '↑' : '↓';
        },
        changeFilter(filter, value) {
            this.$set(this.requests.select, filter.label, filterValue(filter, value));
            this.$set(this.requests.relations, filter.label, { relation: filter.relation, value });
            this.load();
        },
        selectAll(event) {
            this.selectedList = event.target.checked ? this.collection.data.map(row => row.id) : [];
        },
        handleRowAction(event) {
            const action = event.target.closest('.delete[data-route]');
            if (!action || !event.currentTarget.contains(action)) return;
            event.preventDefault();
            this.remove(action.dataset.route);
        },
        deleteSelected() {
            if (!this.selectedList.length) return;
            this.remove(this.config.toolbar.delete.url, { data: { list: this.selectedList.slice() } });
        },
        async remove(url, options) {
            if (!url || this.deleting) return;
            this.deleting = true;
            try {
                const { data } = await axios.delete(url, options);
                this.message = data.message || 'Deleted successfully.';
                await this.load();
            } catch (error) {
                this.message = 'Could not delete the selected records.';
                this.$emit('delete-error', error);
            } finally {
                this.deleting = false;
            }
        },
    },
};
</script>
