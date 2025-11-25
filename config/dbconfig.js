import { Sequelize } from 'sequelize'

import env from './environmentVariable'

const sequelize = new Sequelize(env.DB_NAME, env.DB_USER, env.DB_PASSWORD, {
    host: env.DB_HOST || "127.0.0.1",

    dialect: env.DB_DIALECT || "postgres",
    logging: false
})


