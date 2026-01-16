crm-backend-node/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── config/
│   │   ├── db.js
│   ├── modules/
│   │   └── customer/
│   │       ├── customer.controller.js
│   │       ├── customer.service.js
│   │       ├── customer.repository.js
│   │       └── customer.routes.js
│   ├── middlewares/
│   │   └── error.middleware.js
│   └── utils/
│       ├── AppError.js      
│       └── pagination.js
├── docker/
│   ├── docker-compose.yml
│   └── flyway/
└── package.json

Browser (React FE)
   ↓ Axios
app.js (Express)
   ↓ app.use("/api/customers", customerRoutes)
customer.routes.js
   ↓ router.get("/", getCustomers)
customer.controller.js
   ↓ gọi business
customer.service.js
   ↓ xử lý logic + phân trang
customer.repository.js
   ↓ SQL Server (OFFSET / FETCH)
DB (SQL Server – Docker)


server.js
  ↓
app.js
  ↓
routes/customer.routes.js
  ↓
controllers/customer.controller.js
  ↓
services/customer.service.js
  ↓
repositories/customer.repository.js
  ↓
SQL Server

👉 Quy ước

find* → trả object | null

update/delete → boolean

create → object