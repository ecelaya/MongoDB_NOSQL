// ------------------------------------
// Dataset importados desde MongoDB Compass
// Colecciones de trabajo companies
// ------------------------------------


// ------------------------------------
// Comprobaciones
// ------------------------------------

use practica
db.companies.countDocuments()
db.companies.findOne()


// ------------------------------------
// Transformqaciones
// ------------------------------------

// Transforamción 1 - Sustitución de valores nulos en number_of_employees
db.companies.updateMany(
  { number_of_employees: null },
  { $set: { number_of_employees: 0 } }
)
// Comprobación
db.companies.find(
  { number_of_employees: null }
)

// Transformación 2 - Transformación del campo tag_list a array
db.companies.updateMany(
  { tag_list: { $type: "string" } },
  [
    {
      $set: {
        tag_list: {
          $cond: [
            { $eq: ["$tag_list", ""] },
            [],
            { $split: ["$tag_list", ", "] }
          ]
        }
      }
    }
  ]
)
// Comprobación
db.companies.findOne(
  {},
  { name: 1, tag_list: 1 }
)

// Transformación 3 - Transformación del campo updated_at a tipo fecha
db.companies.updateMany(
  { updated_at: { $type: "string" } },
  [
    {
      $set: {
        updated_at: {
          $dateFromString: {
            dateString: "$updated_at"
          }
        }
      }
    }
  ]
)
// Comprobación:
db.companies.findOne(
  {},
  { name: 1, created_at: 1, updated_at: 1 }
)


// ------------------------------------
// Inserción de Documentos
// ------------------------------------


// Simple
db.companies.insertOne({
  name: "CelayaTech",
  category_code: "web",
  number_of_employees: 50,
  founded_year: 2026,
  offices: [
    {
      city: "Madrid",
      country_code: "ESP"
    }
  ],
  tag_list: ["startup", "web"]
})
// COmprobación
db.companies.find(
  { name: "CelayaTech" }
)

// DOble
db.companies.insertMany([
  {
    name: "DataFuture",
    category_code: "analytics",
    number_of_employees: 120
  },
  {
    name: "CloudNext",
    category_code: "cloud",
    number_of_employees: 300
  }
])


// ------------------------------------
// Queries básicas 
// ------------------------------------


// Empresas del sector  web
db.companies.find(
  { category_code: "web" },
  { name: 1, category_code: 1, number_of_employees: 1 }
).sort({ number_of_employees: -1 })

// Empresas de mas empleados
db.companies.find(
  { number_of_employees: { $gt: 500 } },
  { name: 1, category_code: 1, number_of_employees: 1 }
).sort({ number_of_employees: -1 })

// Empresas más actuales
db.companies.find(
  { founded_year: { $ne: null } },
  { name: 1, category_code: 1, founded_year: 1, founded_month: 1, founded_day: 1 }
)
.sort({ founded_year: -1, founded_month: -1, founded_day: -1 })
.limit(10)

// Actualizaciones más actuales
db.companies.find(
  { updated_at: { $ne: null } },
  { name: 1, category_code: 1, updated_at: 1}
)
.sort({ updated_at: -1})
.limit(10)


// Empresas más antiguas
db.companies.find(
  { founded_year: { $ne: null } },
  { name: 1, category_code: 1, founded_year: 1, founded_month: 1, founded_day: 1 }
)
.sort({ founded_year: 1, founded_month: 1, founded_day: 1 })
.limit(10)

// Empresas actualizadas después del 2013
db.companies.find(
  { updated_at: { $gt: ISODate("2013-01-01T00:00:00Z") } },
  { name: 1, updated_at: 1 }
)

// EMpresas con oficina en Seattle
db.companies.find(
  { "offices.city": "Seattle" },
  { name: 1, offices: 1 }
)

// Empresas con exactamente 5 oficinas
db.companies.find(
  { offices: { $size: 5 } },
  { name: 1, offices: 1 }
)

// Empresas con google como competidor
db.companies.find(
  { "competitions.competitor.name": "Google" },
  { name: 1, competitions: 1 }
)

// Empresas con la etiqueta social
db.companies.find(
  { tag_list: "social" },
  { name: 1, tag_list: 1, category_code: 1 }
)

// Empresas del sector consulting con más de 1000 empleados
db.companies.find(
  {
    category_code: "consulting",
    number_of_employees: { $gt: 1000 }
  },
  { name: 1, category_code: 1, number_of_employees: 1 }
)

// Empresas con 10 o más rondas de financiación
db.companies.find(
  { "funding_rounds.9": { $exists: true } },
  { name: 1, funding_rounds: 1 }
)


// ------------------------------------
// Pipeline de agregación
// ------------------------------------


// Número de empresas por categoría
db.companies.aggregate([
  {
    $group: {
      _id: "$category_code",
      total_empresas: { $sum: 1 }
    }
  },
  {
    $sort: { total_empresas: -1 }
  }
])

// Número medio de empleados por categoría
db.companies.aggregate([
  {
    $match: {
      number_of_employees: { $gt: 0 }
    }
  },
  {
    $group: {
      _id: "$category_code",
      media_empleados: { $avg: "$number_of_employees" }
    }
  },
  {
    $sort: { media_empleados: -1 }
  }
])

// Total de empresas y media de empleados por sector
db.companies.aggregate([
  {
    $match: {
      number_of_employees: { $gt: 0 }
    }
  },
  {
    $group: {
      _id: "$category_code",
      media_empleados: { $avg: "$number_of_employees" },
      total_empresas: { $sum: 1 }
    }
  },
  {
    $sort: { media_empleados: -1 }
  }
])

// Empresas con presencia en más de un país
db.companies.aggregate([
  { $unwind: "$offices" },
  {
    $group: {
      _id: "$name",
      paises: { $addToSet: "$offices.country_code" }
    }
  },
  {
    $project: {
      name: "$_id",
      num_paises: { $size: "$paises" }
    }
  },
  {
    $match: {
      num_paises: { $gt: 1 }
    }
  },
  {
    $sort: { num_paises: -1 }
  }
])

// Empresas con mayor núymero de competidores
db.companies.aggregate([
  {
    $project: {
      name: 1,
      num_competidores: {
        $size: { $ifNull: ["$competitions", []] }
      }
    }
  },
  {
    $sort: { num_competidores: -1 }
  },
  {
    $limit: 10
  }
])