module.exports = (sequelize, DataType) => {
    const restaurant = sequelize.define("restaurant", {
        name: {  
            type: DataType. STRING,
            allowNull: false
        },
        address: {
            type: DataType. STRING,
            allowNull: false
        },
        average_rating:  { 
            type: DataType. FLOAT,
            allowNull: false
        }
    })
    retaurant. associate = (models) => {
        restaurant.Belongsto(models.Cuisine);
        restaurant.Belongsto(models.location);
    
    };
    return restaurant
}
            