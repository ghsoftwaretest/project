migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("a2kxiouv79582uf")

  
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "ii2yp3oe",
    "name": "supplier_custom",
    "type": "json",
    "required": false,
    "unique": false,
    "options": {}
  }))

  
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "cisurkjd",
    "name": "client_custom",
    "type": "json",
    "required": false,
    "unique": false,
    "options": {}
  }))

  
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "5cjriy89",
    "name": "services_custom",
    "type": "json",
    "required": false,
    "unique": false,
    "options": {}
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("a2kxiouv79582uf")

  
  collection.schema.removeField("ii2yp3oe")

  
  collection.schema.removeField("cisurkjd")

  
  collection.schema.removeField("5cjriy89")

  return dao.saveCollection(collection)
})
