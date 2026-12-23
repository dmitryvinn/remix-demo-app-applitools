import assert from 'node:assert/strict';
import {test} from 'node:test';
import build from '../build/index.js';

// Exercise the compiled Remix action. No duplicate validation logic or HTTP server.
const {action} = build.routes['routes/demos/actions'].module;
function submit(body) {
  const request = new Request('http://localhost/demos/actions', {method: 'POST', body});
  return action({request, params: {}, context: {}});
}

for (const [name, fields] of [['missing', {}], ['empty', {answer: ''}], ['whitespace', {answer: '  '}]]) {
  test(`${name} answers return a validation error`, async () => {
    const response = await submit(new URLSearchParams(fields));
    assert.equal(response.status, 400);
    assert.match(await response.json(), /Enter an answer/);
  });
}

test('rejects file submissions without interpreting them as answers', async () => {
  const body = new FormData();
  body.set('answer', new Blob(['egg']), 'answer.txt');
  assert.equal((await submit(body)).status, 400);
});

test('a wrong answer returns feedback without redirecting', async () => {
  const response = await submit(new URLSearchParams({answer: ' toast '}));
  assert.equal(response.status, 400);
  assert.equal(response.headers.get('location'), null);
  assert.equal(await response.json(), 'Sorry, toast is not right.');
});

for (const answer of ['egg', ' Egg ', 'EGG']) {
  test(`redirects ${JSON.stringify(answer)} to the success route`, async () => {
    const response = await submit(new URLSearchParams({answer}));
    assert.equal(response.status, 302);
    assert.equal(response.headers.get('location'), '/demos/correct');
  });
}
