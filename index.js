



const mysql= require("mysql2")
const express= require("express")
const app =express()

const db =mysql.createConnection({


host:"localhost",
password:"",
user:"root",
database: "retail_store",
port:3306
})

app.use(express.json())



app.post("/Suppliers_Table",(req,res)=>{

const query =` 
CREATE TABLE Suppliers(
SupplierId INT PRIMARY KEY AUTO_INCREMENT, 
SupplierName text,
ContactNumber text

);

`
db.execute(query,(error)=>{
   if (error) {
        console.log(error)
       return res.status(500).json({message:"error in query"})
    
   } 
   return res.status(200).json({message:"table create sucfully"}) 
 
})




})

app.post("/products_table",(req,res)=>{

const query =` 
CREATE TABLE Products(
ProductID INT PRIMARY KEY AUTO_INCREMENT, 
ProductName text(200),
Price decimal(10,2),
StouckQuantity INT,
SupplierID INT,
FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
);

`
db.execute(query,(error)=>{
   if (error) {
        console.log(error)
       return res.status(500).json({message:"error in query"})
    
   } 
   return res.status(200).json({message:"table create sucfully"}) 
 
})




})



app.post("/Sales_table",(req,res)=>{

const query =` 
CREATE TABLE Sales(
SaleId INT PRIMARY KEY AUTO_INCREMENT, 
QantitySold INT,
SalesDate DATE,
ProductID INT, 
FOREIGN KEY (ProductID) REFERENCES Products(ProductID) 
);

`
db.execute(query,(error)=>{
   if (error) {
        console.log(error)
       return res.status(500).json({message:"error in query"})
    
   } 
   return res.status(200).json({message:"table create sucfully"}) 
 
})




})









app.post("/ADD_COLUMN",(req,res)=>{

const query =`ALTER TABLE products ADD Category text `
db.execute(query,(error,result)=>{

   if (error) {
      console.log(error)
     return res.status(505).json({message:"error in data base"})
      
   }
   return res.status(200).json({message:"caterory column add successfuly"})

})





})

app.delete("/delete_column",(req,res)=>{
const query=`ALTER TABLE products DROP COLUMN Category`
db.execute(query,(error,result)=>{

if (error) { 
    return res.status(500).json({message:"error in data base"})
    console.log(error)
   
}
   return res.status(200).json({message:"category column has deleted from products"})
})


})





app.put("/update_datatype",(req,res)=>{
const query=`ALTER TABLE suppliers MODIFY COLUMN ContactNumber Varchar(200) `
db.execute(query,(error,result)=>{

if (error) { 
    return res.status(500).json({message:"error in data base"})
    console.log(error)
   
}
   return res.status(200).json({message:"data typr of contact number has been modified"})
})

})
app.put("/add_constrains",(req,res)=>{
const {ProductName}=req.params
const query = `ALTER TABLE Products MODIFY ProductName text NOT NULL`
db.execute(query,(error,result)=>{

if (error) { 
    return res.status(500).json({message:"error in data base",data:{error}})
    console.log(error)
   
}
   return res.status(200).json({message:"constrain add successfuly"})
})

})


app.post("/add_supplier",(req,res)=>{
const {SupplierName,ContactNumber}=req.body
const query =`INSERT INTO suppliers(SupplierName,ContactNumber) VALUES(?,?)`

db.execute(query,[SupplierName,ContactNumber],(error,result)=>{

if (error) { 
    return res.status(500).json({message:"error in data base",data:{error}})
    console.log(error)
   
}
   return res.status(200).json({message:"suppliers add successfully"})
})



})


app.post("/add_product",(req,res)=>{

 const{ProductName,Price,StouckQuantity,SupplierID}=req.body
 //const checkuserexist=`SELECT SupplierID FROM suppliers WHERE SupplierID = ? `
 
 //db.execute(checkuserexist,[SupplierID],(error,result)=>{
   //if (error) {
     // return res.status(500).json({message:"error in query1",data:error.message})
      //console.log(error)
   //}
   //if (!result.length) {
     // return res.status(400).json({message:"user not found"})
      
      
   //}
      const query = `INSERT INTO Products (ProductName, Price,StouckQuantity, SupplierID) VALUES(?,?,?,?)
      
      
      
      `
      db.execute(query,[ProductName, Price, StouckQuantity, SupplierID],(error,result)=>{

         if (error) {
            return res.status(500).json({message:"error in query2"})
            console.log(error)
         }
            return res.status(200).json({message:"product add"})

      })


      

 
 

})

 app.put("/product/:ProductID",(req,res)=>{
     const{ProductID}=req.params
     const{Price}=req.body
     const query= `UPDATE products SET Price = ? WHERE ProductId= ? `
     db.execute(query,[Price,ProductID],(error,result)=>{

      if (error) {
         return res.status(500).json({message:"error in query"})
         console.log(error)         
      }
      if (result.affectedRows==0) {
         return res.status(400).json({message:"product not found"})
         
      }
      return res.status(200).json({message:"product updated"})
     })



 })    

app.delete("/product/:ProductID",(req,res)=>{
 const{ProductID}=req.params
 const query = `DELETE FROM products WHERE ProductID= ? `
 db.execute(query,[ProductID],(error,result)=>{
     if (error) {
         return res.status(500).json({message:"error in query"})
         console.log(error)         
      }
      if (result.affectedRows==0) {
         return res.status(400).json({message:"product not found"})
         
      }
        return res.status(200).json({message:"product deleted"})

 })




})



//6
app.post("/sale_table",(req,res)=>{

const{QantitySold,SalesDate,ProductID}=req.body
const query = `INSERT INTO  sales (QantitySold,SalesDate,ProductID) VALUES(?,?,?) `
db.execute(query,[QantitySold,SalesDate,ProductID],(error,result)=>{
     if (error) {
            return res.status(500).json({message:"error in query"})
            console.log(error)
         }
            return res.status(200).json({message:"2 unit of milk is add"})

})

})
app.get("/sales/:ProductID",(req,res)=>{
   const{ProductID}=req.params
  const query = `SELECT SUM(QantitySold) FROM sales WHERE ProductID=?  `
  db.execute(query,[ProductID],(error,sales)=>{
    if (error) {
         return res.status(500).json({message:"error in query"})
         console.log(error)         
      }
        return res.json({sales})
       
  })
 

})


app.get("/StouckQuantity",(req,res)=>{

 const query=`SELECT MAX(StouckQuantity) FROM products `
 db.execute(query,(error,StouckQuantity)=>{
  if (error) {
   return res.status(500).json({message:"error in query",})
   console.log(error)
  }
    return res.json({StouckQuantity})


 }) 

})


app.get("/suppliername",(req,res)=>{
  
  const query=`SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'`
  db.execute(query,(error,suppliername)=>{

   if (error) {
      return res.status(500).json({message:"error in the query"})
      console.log (error)
   }
      return res.json({suppliername})
     
  })

})

app.get("/products/nosale",(req,res)=>{
 const query=`SELECT p.ProductName
FROM Products p
LEFT JOIN Sales s ON p.ProductID = s.ProductID
WHERE s.ProductID IS NULL;
`
db.execute(query,(error,products_nosale)=>{
  if (error) {
   return res.status(500).json({message:"error in query",data:error.message})
    console.log(message)
  }
    return res.json({products_nosale})

})


})

app.get("/products/name/data",(req,res)=>{

       const query = `SELECT s.SaleID, p.ProductName, s.QantitySold, s.SalesDate
FROM Sales s
JOIN Products p ON s.ProductID = p.ProductID
`
db.execute(query,(error,products_name_sale)=>{
   if (error) {
      return res.status(500).json({message:"error in query",data:error.message})
      console.log(error)
   }
     return res.json({products_name_sale})
})




})

app.post("/create_manager",(req,res)=>{
   const query= `CREATE USER 'store_manager'@'localhost' IDENTIFIED BY 'StrongPassword555556'`
   db.execute(query,(error,result)=>{
      if (error) {
         return res.status(500).json({message:"error in query",data:error.message})
         console.log (error)

      }
        return res.json({result})
   })
   
})

app.post("/revoke",(req,res)=>{
   const query = `REVOKE UPDATE ON retail_store.* FROM 'store_manager'@'localhost'`

   db.execute(query,(error,result)=>{
      if (error) {
         return res.status(500).json({message:"error in query",data:error.message})
         console.log(error)
      }
       return res.json({result})
   })
})


const port =5000
app.listen(port,()=>{

console.log ("we are on the server")

})
