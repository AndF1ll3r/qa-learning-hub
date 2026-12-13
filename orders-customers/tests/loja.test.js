const { describe, it, before } = require('node:test')
const assert = require('node:assert/strict')
const { randomUUID } = require('node:crypto')
const { login, client, customer, create } = require('../support/api')
const contracts = require('../support/contracts')

let api
before(async () => { api = client(await login()) })

const order = () => ({ quantity: 2, totalPrice: 200, discount: 0 })
const resources = {
  customers: { sample: customer, change: { phone: '11988880000' }, invalid: { firstName: 123 } },
  orders: { sample: order, change: { quantity: 3, totalPrice: 300 }, invalid: { quantity: 1.5 } }
}

for (const [path, resource] of Object.entries(resources)) {
  describe(path + ' | Health check', () => {
    it('responde à consulta autenticada com uma lista', async () => {
      assert.ok(Array.isArray(await api('get', path + '?take=1', 200)))
    })
  })

  describe(path + ' | Contrato', () => {
    it('valida os campos e tipos de um registro real e da listagem', async t => {
      const { id } = await create(t, api, path, resource.sample())
      const detail = await api('get', path + '/' + id, 200)
      const list = await api('get', path, 200)
      const validate = contracts[path]
      assert.equal(detail.id, id)
      assert.ok(validate(detail), JSON.stringify(validate.errors))
      assert.ok(list.some(item => item.id === id))
      for (const item of list) assert.ok(validate(item), JSON.stringify(validate.errors))
    })
  })

  describe(path + ' | Funcionais', () => {
    it('persiste a alteração sem trocar o identificador', async t => {
      const original = await create(t, api, path, resource.sample())
      const route = path + '/' + original.id
      await api('patch', route, 200, resource.change)
      const saved = await api('get', route, 200)
      assert.deepEqual(saved, { ...original, ...resource.change, updatedAt: saved.updatedAt })
    })

    it('recusa um campo com tipo inválido', async () => {
      const error = await api('post', path, 400, resource.invalid)
      assert.match(JSON.stringify(error.message), new RegExp(Object.keys(resource.invalid)[0]))
    })

    it('informa que o identificador não existe', async () => {
      await api('get', path + '/' + randomUUID(), 404)
    })
  })
}

describe('customers | Aceitação', () => {
  it('permite localizar o cliente cadastrado pelo e-mail', async t => {
    const data = customer()
    const { id } = await create(t, api, 'customers', data)
    const found = await api('get', 'customers?where[email][equals]=' + encodeURIComponent(data.email), 200)
    assert.deepEqual(found.map(item => item.id), [id])
    assert.equal(found[0].email, data.email)
    assert.equal(found[0].firstName, data.firstName)
  })
})

describe('orders | Aceitação', () => {
  it('registra um pedido e o apresenta no histórico do cliente correto', async t => {
    const buyer = await create(t, api, 'customers', customer())
    const data = { ...order(), customer: { id: buyer.id } }
    const saved = await api('post', 'orders', 201, data)
    try {
      const history = await api('get', 'customers/' + buyer.id + '/orders', 200)
      assert.deepEqual(history.map(item => item.id), [saved.id])
      assert.equal(history[0].quantity, data.quantity)
      assert.equal(history[0].totalPrice, data.totalPrice)
      assert.equal(saved.customer.id, buyer.id)
    } finally {
      await api('delete', 'orders/' + saved.id, 200)
    }
  })
})
