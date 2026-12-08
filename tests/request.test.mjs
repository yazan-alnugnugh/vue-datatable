import assert from 'node:assert/strict';
import test from 'node:test';
import { nextSort, filterValue } from '../src/request.mjs';

test('toggles the active sort without mutating the column prop', () => {
    const column = Object.freeze({ column: 'name', sort: Object.freeze({}) });
    const first = nextSort(column, {});
    assert.deepEqual(first, { type: 'normal', column: 'name', sortDir: 'desc' });
    assert.equal(nextSort(column, first).sortDir, 'asc');
});

test('passes relation metadata and retains zero as a filter value', () => {
    assert.deepEqual(filterValue({ relation: 'owner' }, 0), {
        type: 'relational', relation: 'owner', searchColumn: 'id', value: 0,
    });
});
