# Vue Datatable

[![Documentation](https://img.shields.io/badge/documentation-GitHub%20Pages-2854a5)](https://yazan-alnugnugh.github.io/vue-datatable/)
[![GitHub tag](https://img.shields.io/github/v/tag/yazan-alnugnugh/vue-datatable?sort=semver&label=GitHub%20tag)](https://github.com/yazan-alnugnugh/vue-datatable/tags)
[![Build and tests](https://github.com/yazan-alnugnugh/vue-datatable/actions/workflows/tests.yml/badge.svg)](https://github.com/yazan-alnugnugh/vue-datatable/actions/workflows/tests.yml)
[![npm version](https://img.shields.io/npm/v/@yazan.alnughnugh/vue-datatable)](https://www.npmjs.com/package/@yazan.alnughnugh/vue-datatable)
[![npm downloads per month](https://img.shields.io/npm/dm/@yazan.alnughnugh/vue-datatable)](https://www.npmjs.com/package/@yazan.alnughnugh/vue-datatable)
[![MIT license](https://img.shields.io/badge/license-MIT-slate)](https://github.com/yazan-alnugnugh/vue-datatable/blob/master/LICENSE)

[Documentation and interactive playground](https://yazan-alnugnugh.github.io/vue-datatable/)

A Vue 2 component for server-side search, sorting, pagination, selection and deletion. Use a bundler with Vue single-file component support.

```sh
npm install vue@2.7 axios@1
npm install github:yazan-alnugnugh/vue-datatable#v2.1.0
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
