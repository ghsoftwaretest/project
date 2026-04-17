migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("a2kxiouv79582uf")

  
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "du0jiouh",
    "name": "supplier_country",
    "type": "text",
    "required": false,
    "unique": false,
    "options": {
      "min": null,
      "max": null,
      "pattern": ""
    }
  }))

  
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "brreaa1j",
    "name": "client_country",
    "type": "text",
    "required": false,
    "unique": false,
    "options": {
      "min": null,
      "max": null,
      "pattern": ""
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("a2kxiouv79582uf")

  
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "du0jiouh",
    "name": "supplier_state",
    "type": "text",
    "required": false,
    "unique": false,
    "options": {
      "min": null,
      "max": null,
      "pattern": ""
    }
  }))

  
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "brreaa1j",
    "name": "client_state",
    "type": "text",
    "required": false,
    "unique": false,
    "options": {
      "min": null,
      "max": null,
      "pattern": ""
    }
  }))

  return dao.saveCollection(collection)
})
