const mongoose= require("mongoose");

const booksSchema= new mongoose.Schema (
    {
        isbn: String,
        title: String,
        author: String,
        review: String
    }
);

module.exports= mongoose.model("Book", booksSchema);
