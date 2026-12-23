const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
test('sample configuration is valid',()=>{
 const ctx={window:{}};
 vm.runInNewContext(fs.readFileSync('config.js','utf8'),ctx);
 const c=ctx.window.VALENTINE_CONFIG;
 assert.ok(c.sender && c.recipient);
 assert.equal(c.questions.length,8);
 for(const q of c.questions){
  assert.equal(q.options.length,4);
  assert.equal(q.feedbackPerOption.length,q.options.length);
  assert.ok(Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<q.options.length);
 }
});
test('HTML loads configuration before application',()=>{
 const h=fs.readFileSync('index.html','utf8');
 assert.ok(h.includes('src="config.js"'));
 assert.ok(h.indexOf('src="config.js"')<h.indexOf('src="script.js"'));
 assert.ok(h.includes('id="optional-fullscreen"'));
 assert.ok(h.includes('id="question-count"'));
});
