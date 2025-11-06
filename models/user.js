module.exports = (sequelize, DataType) => {
    const user = sequelize.define("user", {
        username: {  
            type: DataType.String,
            allowNull: false
        },
        password: {
            type: DataType. STRING,
            allowNull: false
        },
        email:  { 
            type: DataType. STRING,
            allowNull: false
        }
    });
    User.associate = (models)  => {
        User.Belongsto(models.Review);
    };
    return user
}
            