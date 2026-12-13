const Ajv = require('ajv')
const ajv = new Ajv({ allErrors: true })
const id = { type: 'string', minLength: 1 }
const link = { type: ['object', 'null'], required: ['id'], properties: { id } }
const text = { type: ['string', 'null'] }
const integer = { type: ['integer', 'null'] }
const timestamp = { type: 'string', pattern: '^\\d{4}-\\d{2}-\\d{2}T' }

function contract(fields) {
  const properties = { id, createdAt: timestamp, updatedAt: timestamp, ...fields }
  return ajv.compile({ type: 'object', properties, required: Object.keys(properties) })
}

module.exports = {
  customers: contract({ firstName: text, lastName: text, phone: text, email: text, address: link }),
  orders: contract({ customer: link, product: link, discount: { type: ['number', 'null'] }, quantity: integer, totalPrice: integer })
}
