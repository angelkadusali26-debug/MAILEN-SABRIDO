module.exports = (sequelize, DataType) => {
    const location = sequelize.define("location", {
        city: {  
            type: DataType.STRING,
            allowNull: false
        },
        state: {
            type: DataType. STRING,
            allowNull: false
        },
        country:  { 
            type: DataType. STRING,
            allowNull: false
        } 
    })
    location. associate = (models) => {
        location.HasMany(models.Restaurant);
    };
    return location
}