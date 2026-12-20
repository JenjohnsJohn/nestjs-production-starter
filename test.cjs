const assert=require('node:assert/strict');
const Orders=require('./orders.cjs');
const orders=new Orders();
assert.equal(orders.create({id:'A',quantity:1}).id,'A');
assert.throws(()=>orders.create({id:' A ',quantity:2}),/Duplicate/);
assert.throws(()=>orders.create({id:'B',quantity:0}),RangeError);
