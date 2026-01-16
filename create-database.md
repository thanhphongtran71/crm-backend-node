/opt/mssql-tools/bin/sqlcmd -S localhost -U sa -P 'Phong773771!!!'

docker exec -it crm-sqlserver bash

/opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P 'Phong773771!!!' -C

CREATE DATABASE crm;
GO

SELECT name FROM sys.databases;
GO


