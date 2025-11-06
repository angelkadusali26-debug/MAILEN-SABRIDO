module.exports = (sequelize, DataType) => {
    const review = sequelize.define("review", {
        rating: {  
            type: DataType.INT,
            allowNull: false
        },
        comment: {
            type: DataType. STRING,
            allowNull: false
        },
        review_date:  { 
            type: DataType. DATETIME,
            allowNull: false
        } 
    })
    review.associate = (models) => {
        review.Belongsto(models.Restaurant);
    };
    return review
}
            
            