# Vue Datatable

A Vue 2 component for server-side search, sorting, pagination, selection and deletion. Use a bundler with Vue single-file component support.

```sh
npm install @yazan.alnughnugh/vue-datatable vue@2 axios
```

```vue
<template>
    <data-table :config="{ url: '/products/grid' }" :columns="columns" />
</template>

<script>
import DataTable from '@yazan.alnughnugh/vue-datatable';

export default {
    components: { DataTable },
    data: () => ({
        columns: [{ column: 'name', label: 'Name', sort: { sortable: true } }],
    }),
};
</script>
```

The component posts `search`, `perPage`, `sort` and `select` to `config.url`. Return a Laravel paginator under `collection` with `data`, `total`, `from`, `to`, `prev_page_url` and `next_page_url`. Each row needs a unique `id`.

- Pass `perPage.counts` to set available page sizes, or `perPage.show: false` to hide the selector.
- Pass `filters.selection.data` with entries containing `label`, `rows`, `column` for the display field, and optional `searchColumn`, `type`, and `relation`.
- Set `config.toolbar.delete.url` to enable bulk deletion. It receives a DELETE request with `{ list: [id, ...] }`.
- Use the `actions` scoped slot and its `row` prop for row actions. The legacy `row.action` array accepts `[html, visible]` pairs. Supply only trusted HTML to that field.
- Listen for `load-error` and `delete-error` for application-specific error handling.

If you use Tailwind CSS, include this package's Vue files in its content scan. Validate and authorize grid requests and delete operations on the server.

Run `npm test` with Node.js 22 or newer.
