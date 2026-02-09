'use strict';

const { ApplicationError } = require('@strapi/utils').errors;

module.exports = {
    async beforeCreate(event) {
        const { data } = event.params;

        if (!data.name) {
            throw new ApplicationError('Invalid Name');
        };

        if (!data.price || data.price <= 0) {
            throw new ApplicationError('Invalid Price');
        };

        if (!data.stock || data.stock < 0) {
            throw new ApplicationError('Invalid stock');
        }
    },

    async beforeUpdate(event) {
        const { data } = event.params;

        if (data.stock !== undefined && data.stock < 0) {
            throw new ApplicationError('Stock cannot be negative');
        }

        if (data.price !== undefined && data.price <= 0) {
            throw new ApplicationError('Price cannot be negative');
        }
    }
};
