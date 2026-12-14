const test = require('node:test');
const assert = require('node:assert');
const { escapeHTML, formatNum } = require('./utils.js');

test('escapeHTML escapes basic HTML entities', () => {
    assert.strictEqual(escapeHTML('<script>alert(1)</script>'), '&lt;script&gt;alert(1)&lt;/script&gt;');
});

test('escapeHTML escapes quotes and ampersands', () => {
    assert.strictEqual(escapeHTML('Tom & Jerry "The Movie" \'92'), 'Tom &amp; Jerry &quot;The Movie&quot; &#39;92');
});

test('escapeHTML handles non-strings gracefully', () => {
    assert.strictEqual(escapeHTML(null), '');
    assert.strictEqual(escapeHTML(undefined), '');
    assert.strictEqual(escapeHTML(123), '123');
    assert.strictEqual(escapeHTML(['<script>alert(1)</script>']), '&lt;script&gt;alert(1)&lt;/script&gt;');
    assert.strictEqual(escapeHTML({ toString: () => '<img src=x onerror=alert(1)>' }), '&lt;img src=x onerror=alert(1)&gt;');
});

test('escapeHTML returns same string if no entities', () => {
    assert.strictEqual(escapeHTML('Safe String 123'), 'Safe String 123');
});

perf-optimize-hasanydata-8568821497073767904
function hasAnyData(projectData) {
    for (let sys in projectData) {
        for (let item in projectData[sys]) return true;
    }
    return false;
}

test('hasAnyData returns false when projectData is empty', () => {
    const projectData = { lighting: {}, cabling: {}, bms: {} };
    assert.strictEqual(hasAnyData(projectData), false);
});

test('hasAnyData returns true when projectData contains items in any system', () => {
    const projectDataWithLighting = { lighting: { fixture1: { quantity: 5 } }, cabling: {}, bms: {} };
    assert.strictEqual(hasAnyData(projectDataWithLighting), true);

    const projectDataWithBms = { lighting: {}, cabling: {}, bms: { sensor1: { quantity: 2 } } };
    assert.strictEqual(hasAnyData(projectDataWithBms), true);

test('formatNum rounds numbers to two decimal places', () => {
    assert.strictEqual(formatNum(12.3456), 12.35);
    assert.strictEqual(formatNum(12.344), 12.34);
    assert.strictEqual(formatNum(10), 10);
    assert.strictEqual(formatNum(0), 0);
});

test('formatNum handles string representations of numbers', () => {
    assert.strictEqual(formatNum('12.345'), 12.35);
    assert.strictEqual(formatNum('100'), 100);
});

test('formatNum handles negative numbers', () => {
    assert.strictEqual(formatNum(-5.6789), -5.68);
  main
});
