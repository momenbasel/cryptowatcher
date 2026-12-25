import assert from 'node:assert/strict'
import test from 'node:test'
import { getMarkets } from '../src/api/coingecko.ts'

test('requests saved IDs outside the first market page using the active currency', async (t) => {
  const coin = { id: 'outside-top-100', market_cap_rank: 340 }
  t.mock.method(globalThis, 'fetch', async (url) => {
    const params = new URL(url).searchParams
    assert.equal(params.get('ids'), 'outside-top-100,missing-id')
    assert.equal(params.get('vs_currency'), 'eur')
    assert.equal(params.get('per_page'), '2')
    assert.equal(params.get('page'), '1')
    return Response.json([coin])
  })
  assert.deepEqual(await getMarkets('eur', 1, 2, true, [coin.id, 'missing-id']), [coin])
})

test('an empty watchlist never fetches the general market', async (t) => {
  t.mock.method(globalThis, 'fetch', () => assert.fail('unexpected request'))
  assert.deepEqual(await getMarkets('usd', 1, 0, true, []), [])
})

test('ordinary market queries retain pagination and omit the IDs filter', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url) => {
    const params = new URL(url).searchParams
    assert.equal(params.has('ids'), false)
    assert.equal(params.get('page'), '3')
    return Response.json([])
  })
  await getMarkets('usd', 3)
})
