import test from 'node:test';import assert from 'node:assert';
import {computeTotals,mockAiParse} from '../src/invoice.js';import {loadConfig} from '../src/config.js';
test('totals with VAT',()=>{const t=computeTotals([{description:'Design',quantity:2,unitPrice:50000}]);assert.equal(t.subtotal,100000);assert.equal(t.vat,7500);assert.equal(t.total,107500)});
test('rejects bad quantity',()=>assert.throws(()=>computeTotals([{quantity:0,unitPrice:1}])));
test('mock AI parses prompt',()=>{const r=mockAiParse('2 logo designs at 50000, hosting for 30000');assert.equal(r.mode,'mock');assert.equal(r.items[0].quantity,2);assert.equal(r.items[1].unitPrice,30000)});
test('config from env, CORS list',()=>{const c=loadConfig({PORT:'8080',CORS_ORIGINS:'https://a.example, https://b.example'});assert.equal(c.port,8080);assert.deepEqual(c.corsOrigins,['https://a.example','https://b.example'])});
test('config rejects bad port',()=>assert.throws(()=>loadConfig({PORT:'nope'})));
