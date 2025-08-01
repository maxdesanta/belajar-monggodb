// koneksi monggodb
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/moviedb')
    .then(() => console.log('Database connected'))
    .catch(err => console.log(err));

// membuat schema
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    brand: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: [0, "Minimal tidak minus"]
    },
    color: {
        type: String,
        required: true
    },
    size: [{
        type: String,
        required: true
    }],
    description: {
        type: String,
        required: true,
        maxLength: 150
    },
    condition: {
        type: String,
        required: true,
        enum: ['baru', 'bekas'],
        default: 'baru'
    },
    stock: {
        type: Number,
        required: true,
        min: [0, "Minimal tidak minus"]
    },
	availability: {
        online: {
            type: Boolean,
            required: true
        },
        offline: {
            type: Boolean,
            required: true
        }

	}
});

productSchema.methods.outStock = function() {
    this.stock = 0;
    this.availability.online = false;
    this.availability.offline = false;
    return this.save();
}

// membuat model
const Product = mongoose.model('Product', productSchema);

const changeStock = async (id) => {
    const findProduct = await Product.findById(id);
    await findProduct.outStock();
    console.log(`Product ${findProduct.name} is out of stock.`);
}

changeStock('688b16ec31202fc45d0540fb');

/*
const tshirt = new Product({
    "name": "Kemeja Flanel",
    "brand": "Hollister",
    "price": 750000,
    "color": "biru muda",
    "size": ["S", "M", "L"],
    "description": "Kemeja flanel dengan warna yang cerah, terbuat dari bahan flanel yang nyaman dan berkualitas tinggi.",
    "condition": "baru",
    "stock": 25,
    "availability": {
        "online": true,
        "offline": true
    }
});

tshirt.save()
    .then(product => console.log(product))
    .catch(err => console.log(err));



Product.findOneAndUpdate({ name: "Kemeja Flanel" }, 
    {
        "name": "Kemeja Flanel",
        "brand": "Hollister",
        "price": 700000,
        "color": "biru muda",
        "size": ["S", "M", "L"],
        "description": "Kemeja flanel dengan warna yang cerah, terbuat dari bahan flanel yang nyaman dan berkualitas tinggi.",
        "condition": "baru",
        "stock": 20,
        "availability": {
            "online": true,
            "offline": true
        }
    },
    {
        new: true,
        runValidators: true
    }
).then(product => console.log(product))
.catch(err => console.log(err));

*/