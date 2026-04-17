migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("a2kxiouv79582uf")

  
  collection.schema.removeField("kls7euz5")

  
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "mw2ryd93",
    "name": "supplier_vat",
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
    "id": "kls7euz5",
    "name": "supplier_vat",
    "type": "bool",
    "required": false,
    "unique": false,
    "options": {}
  }))

  
  collection.schema.removeField("mw2ryd93")

  return dao.saveCollection(collection)
})
