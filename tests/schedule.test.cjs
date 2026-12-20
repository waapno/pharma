const test=require('node:test');
const assert=require('node:assert/strict');
const {getSchedule}=require('../js/schedule.js');
test('okno začíná přesně v 7:30 Praha',()=>{assert.equal(getSchedule(new Date('2026-12-19T06:29:00Z')).inWindow,false);assert.equal(getSchedule(new Date('2026-12-19T06:30:00Z')).inWindow,true);});
test('nejpozději v 19:30 je mimo okno',()=>{assert.equal(getSchedule(new Date('2026-12-19T18:29:00Z')).inWindow,true);assert.equal(getSchedule(new Date('2026-12-19T18:30:00Z')).inWindow,false);});
test('letní čas respektuje Prahu',()=>{assert.equal(getSchedule(new Date('2026-07-01T05:30:00Z')).time,'07:30');assert.equal(getSchedule(new Date('2026-07-01T17:30:00Z')).inWindow,false);});
