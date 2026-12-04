const {test} = require('node:test');
const assert = require('node:assert/strict');
const {AI} = require('../app/ai.cjs');

test('terminal model error rejects promptly with the real cause', () => {
  const ai = new AI('.');
  let failure;
  ai.active = {threadId:'t', reject:e=>{failure=e;}};
  ai.receive({method:'error',params:{threadId:'t',error:{message:'Connection failed'},willRetry:false}});
  assert.equal(failure.message,'Connection failed');
  assert.equal(ai.active,null);
});

test('a recovered connection clears the retry watchdog', () => {
  const ai = new AI('.');
  let warning;
  ai.on('retry',message=>{warning=message;});
  ai.active = {threadId:'t',text:'',retryTimer:null};
  ai.receive({method:'error',params:{threadId:'t',error:{message:'Connection failed'},willRetry:true}});
  assert.match(warning,/正在重试/);
  assert.ok(ai.active.retryTimer);
  ai.receive({method:'item/agentMessage/delta',params:{threadId:'t',delta:'OK'}});
  assert.equal(ai.active.retryTimer,null);
  assert.equal(ai.active.text,'OK');
});
