// 1. Insert
db.movies.insertOne({ id: 6, title: "Dune", genre: "Sci-Fi", year: 2021, rating: 8.0 });

// 2. Retrieve all
db.movies.find();

// 3. Retrieve Sci-Fi
db.movies.find({ genre: "Sci-Fi" });

// 4. Retrieve rating >= 8
db.movies.find({ rating: { $gte: 8 } });

// 5. Update rating for id = 3
db.movies.updateOne({ id: 3 }, { $set: { rating: 8.3 } });

// 6. Delete movie with id = 4
db.movies.deleteOne({ id: 4 });

// 7. Count total movies
db.movies.countDocuments();

// 8. Bonus: Sort by rating descending
db.movies.find().sort({ rating: -1 });
