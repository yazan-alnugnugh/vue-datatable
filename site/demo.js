import Vue from 'vue';
import axios from 'axios';
import DataTable from '../index.vue';

const endpoint = '/__example/inventory';
const stockOptions = [{ id: 0, label: 'Sold out' }, { id: 1, label: 'In stock' }];
let inventory = [
    { id: 1, name: 'A5 Dot Notebook', in_stock: 1, price: 18 },
    { id: 2, name: 'Aluminum Pen', in_stock: 0, price: 29 },
    { id: 3, name: 'Canvas Desk Mat', in_stock: 1, price: 42 },
    { id: 4, name: 'Daily Planner', in_stock: 1, price: 26 },
    { id: 5, name: 'Felt Cable Organizer', in_stock: 0, price: 12 },
    { id: 6, name: 'Hardcover Notebook', in_stock: 0, price: 24 },
    { id: 7, name: 'Oak Pencil Tray', in_stock: 1, price: 30 },
    { id: 8, name: 'Pocket Notebook', in_stock: 1, price: 10 },
    { id: 9, name: 'Travel Pen Case', in_stock: 1, price: 21 },
];

const currency = new Intl.NumberFormat('en', { style: 'currency', currency: 'USD' });

axios.defaults.adapter = async config => {
    const url = new URL(config.url, location.origin);
    const data = typeof config.data === 'string' ? JSON.parse(config.data) : config.data;
    let payload;
    if (url.pathname !== endpoint) throw new Error('Unknown demo route');
    if (config.method === 'delete') {
        inventory = inventory.filter(row => !data.list.includes(row.id));
        payload = { message: 'Selected demo rows removed. Reload to reset the inventory.' };
    } else {
        const search = data.search.trim().toLowerCase();
        const stock = data.select.Availability?.value ?? '';
        const order = ['name', 'price'].includes(data.sort.column) ? data.sort.column : 'name';
        const direction = data.sort.sortDir === 'desc' ? -1 : 1;
        const rows = inventory.filter(row => row.name.toLowerCase().includes(search)
            && (stock === '' || row.in_stock === stock));
        rows.sort((a, b) => direction * (order === 'price' ? a.price - b.price : a.name.localeCompare(b.name)));
        const page = Number(url.searchParams.get('page')) || 1;
        const start = (page - 1) * data.perPage;
        const pageRows = rows.slice(start, start + data.perPage).map(row => ({
            ...row,
            price: currency.format(row.price),
            status: stockOptions[row.in_stock].label,
        }));
        payload = { collection: {
            data: pageRows, from: pageRows.length ? start + 1 : null, to: pageRows.length ? start + pageRows.length : null,
            total: rows.length, per_page: data.perPage,
            prev_page_url: page > 1 ? endpoint + '?page=' + (page - 1) : null,
            next_page_url: start + data.perPage < rows.length ? endpoint + '?page=' + (page + 1) : null,
        } };
    }
    return { data: payload, status: 200, statusText: 'OK', headers: {}, config };
};

new Vue({
    render: h => h(DataTable, { props: {
        config: { url: endpoint, toolbar: { delete: { url: endpoint } } },
        columns: [
            { column: 'name', label: 'Product', sort: { sortable: true } },
            { column: 'status', label: 'Inventory' },
            { column: 'price', label: 'Price', sort: { sortable: true } },
        ],
        perPage: { counts: [4, 8] },
        filters: {
            selection: { data: [{ label: 'Availability', searchColumn: 'in_stock', column: 'label', rows: stockOptions }] },
        },
    } }),
}).$mount('#vue-demo');
