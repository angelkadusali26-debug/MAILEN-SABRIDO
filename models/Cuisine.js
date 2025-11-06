module.exports = (sequelize, DataType) => {
    const cuisine = sequelize.define("cuisine", {
        cuisine_name:{  
            type: DataType.STRING,
            allowNull: false
        }
        
    });
    cuisine. associate = (models) => {
        cuisine.HasMany(models.Restaurant);
    };
    return cuisine
}