const { spec, settings } = require('pactum')
const assert = require('node:assert/strict')
const { randomUUID } = require('node:crypto')

const base = new URL(process.env.API_URL || 'http://127.0.0.1:3000/api')
if (!['localhost', '127.0.0.1'].includes(base.hostname)) {
  throw new Error('Use uma instância local e descartável da loja EBAC.')
}
const url = base.href.replace(/\/$/, '')
settings.setLogLevel('SILENT')

async function login() {
  const response = await spec().post(url + '/login').withJson({
    username: process.env.API_USER || 'admin',
    password: process.env.API_PASSWORD || 'admin'
  }).expectStatus(201)
  assert.ok(response.body.accessToken)
  return response.body.accessToken
}

function client(token) {
  return async function request(method, path, status, data) {
    const call = spec()[method](url + '/' + path)
    if (token) call.withHeaders('Authorization', 'Bearer ' + token)
    if (data !== undefined) call.withJson(data)
    const response = await call
    assert.equal(response.statusCode, status, method + ' ' + path + ' retornou ' + response.statusCode)
    return response.body
  }
}

function customer() {
  return { firstName: 'Ana', lastName: 'Silva', email: randomUUID() + '@example.com', phone: '11999990000' }
}

async function create(t, api, resource, data) {
  const record = await api('post', resource, 201, data)
  assert.ok(record.id)
  t.after(() => api('delete', resource + '/' + record.id, 200))
  return record
}

module.exports = { login, client, customer, create }
