// koneksi monggodb
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/moviedb')
    .then(() => console.log('Database connected'))
    .catch(err => console.log(err));


// membuat schema
const movieSchema = new mongoose.Schema({
    title: String,
    genre: String,
    director: String,
    year: Number,
    rating: Number,
});

// membuat model
const Movie = mongoose.model('Movie', movieSchema);



// membuat document
/*
const movie = new Movie({
    title: 'The Shawshank Redemption',
    year: 1994,
    score: 9.3,
    director: 'Frank Darabont'
});

// simpan document ke database
movie.save();
*/

// membuat banyak document
/*
Movie.insertMany([
	{
		"title": "Black Panther",
		"genre": "Action",
		"director": "Ryan Coogler",
		"year": 2018,
		"rating": 7.3,
	},
	{
		"title": "Avengers: Infinity War",
		"genre": "Action",
		"director": "Anthony Russo, Joe Russo",
		"year": 2018,
		"rating": 8.4,
	},
	{
		"title": "Joker",
		"genre": "Crime",
		"director": "Todd Phillips",
		"year": 2019,
		"rating": 8.4,
	},
	{
		"title": "Parasite",
		"genre": "Drama",
		"director": "Bong Joon Ho",
		"year": 2019,
		"rating": 8.6,
	},
	{
		"title": "Spider-Man: Into the Spider-Verse",
		"genre": "Animation",
		"director": "Bob Persichetti, Peter Ramsey, Rodney Rothman",
		"year": 2018,
		"rating": 8.4,
	}
])
    .then(() => console.log('Data inserted'))
    .catch(err => console.log(err));
*/

// menampilkan semua data
/*
Movie.find()
    .then(movies => console.log(movies))
    .catch(err => console.log(err));
*/

// menampilkan data berdasarkan tahun
/*
Movie.find({ year: { $gte: 2018} })
    .then(movies => console.log(movies))
    .catch(err => console.log(err));
*/

// menampilkan data berdasarkan id
/*
Movie.findById('688af0bb7806364834576a01')
    .then(movies => console.log(movies))
    .catch(err => console.log(err));
*/

// mengubah data
/*
Movie.updateOne({ title: "Black Panther" }, { rating: 7.5 })
    .then(movies => console.log(movies))
    .catch(err => console.log(err));

*/

// mengubah data dengan find by id
/*
Movie.findByIdAndUpdate('688af0bb78063648345769fe', { rating: 8 })
    .then(movies => console.log(movies))
    .catch(err => console.log(err));
*/

// menghapus data
/*
Movie.deleteOne({title: "Avengers: Infinity War"})
    .then(movies => console.log(movies))
    .catch(err => console.log(err));
*/

// menghapus data dengan find by id
/*
Movie.findByIdAndDelete('688af0bb78063648345769ff')
    .then(movies => console.log(movies))
    .catch(err => console.log(err));
*/