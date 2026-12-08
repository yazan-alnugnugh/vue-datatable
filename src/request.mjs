export function nextSort(column, previous) {
    const key = column.sort.sortColumn || column.column;
    const type = column.sort.type || 'normal';
    const sameSort = key === previous.column && type === previous.type;
    const direction = sameSort ? previous.sortDir : column.sort.sortDir || 'asc';
    const sort = { column: key, type, sortDir: direction === 'asc' ? 'desc' : 'asc' };
    for (const attribute of ['table', 'foreign_key', 'primary']) {
        if (column.sort[attribute]) sort[attribute] = column.sort[attribute];
    }
    return sort;
}

export function filterValue(filter, value) {
    return {
        type: filter.type || (filter.relation ? 'relational' : 'normal'),
        relation: filter.relation,
        searchColumn: filter.searchColumn || 'id',
        value,
    };
}
