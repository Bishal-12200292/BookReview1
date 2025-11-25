const express = require('express');
const connectdb = require('./database/db');
const users=require('./models/users');
const Book=require('./models/books');
const app=express();
const port=3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({extended:true}));
app.use(express.json());

connectdb();

app.get('/login', (req,res)=> {
    res.render('login')
});

app.get('/register', (req,res)=>{
    res.render('register')
});

app.get("/books", async (req, res) => {
  const query = req.query.q || "";

  const books = await Book.find(
    query
      ? {
          $or: [
            { title: new RegExp(query, "i") },
            { author: new RegExp(query, "i") },
            { isbn: new RegExp(query, "i") }
          ]
        }
      : {}
  );

  res.render("books", { books, query });  // ✅ pass query to EJS
});

app.get('/Addbooks', (req,res)=>{
res.render('Addbooks')
});

app.post('/register', async (req,res) =>
{ const{ username, email, password} =req.body; 
    try { 
        const newUser= new users({username, email, password});
        await newUser.save();
        res.send("Users registered Successfully!");
        console.log('new user saved in database');

    }

    catch(err) {
            res.send('Error occured!');
            console.error('problem in posting data');
    }

});

app.post('/login', async (req,res)=> 
{ 
    const {username, password}=req.body;
     try{
        const user= await users.findOne({username});
        if (!user)
        {
            return res.send("no user found")
        }

        if(password!== user.password)
        {
            return res.send("Password didn't match")
        }

        res.redirect('/books');
        console.log('new user logged in');
     }
     catch (err) {
        console.log('error loggin in');
        res.send('Login failed');
     }

});

app.post("/Addbooks", async (req,res)=> {
const {isbn, title, author,review }= req.body;
try {
const newbook= new Book({isbn, title, author,review});
await newbook.save();
console.log('new book added');
res.redirect('/books');
}
catch(error) {
    console.log('error occured while adding book',error);
    res.send('book not added');

}
});

app.post('/books/:id/review', async (req,res)=>
{ const bookid= req.params.id;
    const newreview=req.body.review;

    try{
        await Book.findByIdAndUpdate(bookid, {review: newreview});
        res.redirect('/books');
    }
    catch (error)
    {  console.log('error while updating');
        res.send("No update in book");

    }

});

app.post('/books/:id/delete', async (req,res)=>
{ const bookid=req.params.id;
    try{ await Book.findByIdAndDelete(bookid);
        res.redirect('/books');

    }
    catch (error) {
        console.log('Error deleting book');
        res.send("Delete Successful");
        
    }

});

app.listen(port,()=> {
    console.log('app is running on port 3000')
});