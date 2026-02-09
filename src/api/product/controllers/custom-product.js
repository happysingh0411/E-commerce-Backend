'use strict';

const { viewproduct, editproduct, byname } = require("../services/custom-product");

module.exports = {

    async addproduct(ctx) {
        try {
            const data = ctx.request.body;

            const product = await strapi
                .service('api::product.custom-product')
                .addproduct(data);

            ctx.body = {
                id: product.id,
                name: product.name,
                price: product.price,
                stock: product.stock,
                description: product.description,
            };

        } catch (error) {
            ctx.throw(400, error.message);
        }
    },

    async removeproduct(ctx) {
        try {
            const { id } = ctx.params;

            const product = await strapi
                .service('api::product.custom-product')
                .removeproduct(id);

            ctx.body = {
                id: product.id,
                name: product.name,
                price: product.price,
                stock: product.stock,
                description: product.description,
            };

        } catch (error) {
            strapi.log.error(error);
            ctx.throw(400, error.message || 'Something went wrong');
        };
    },

    async viewproduct(ctx) {
        try {
            const { id } = ctx.params;

            const product = await strapi
                .service('api::product.custom-product')
                .viewproduct(id);

            ctx.body = {
                id: product.id,
                name: product.name,
                price: product.price,
                stock: product.stock,
                description: product.description,
            };
        } catch (error) {
            ctx.throw(400, error.message);
        };
    },

    async viewproducts() {
        try {
            const productlist = await strapi
                .service('api::product.custom-product')
                .viewproducts();

            return productlist.map(product => ({
                id: product.id,
                name: product.name,
                price: product.price,
                stock: product.stock,
                description: product.description
            }));
        } catch (error) {
            ctx.throw(400, error.message);
        };
    },

    async editproduct(ctx) {
        try {
            const { id } = ctx.params;
            const data = ctx.request.body;

            const editedproduct = await strapi
                .service('api::product.custom-product')
                .editproduct(id, data);

            ctx.body = {
                id: editedproduct.id,
                name: editedproduct.name,
                price: editedproduct.price,
                stock: editedproduct.stock,
                description: editedproduct.description,
            };
        } catch (error) {
            ctx.throw(400, error.message);
        }
    },

    async byname(ctx) {
        try {
            const { name } = ctx.query;

            if (!name) {
                return ctx.badRequest('Product name is required');
            };

            const products = await strapi
                .service('api::product.custom-product')
                .byname(name);

            ctx.body = products;
        } catch (error) {
            ctx.throw(400, error.message);
        }
    },

    async search(ctx) {
        const { q } = ctx.query;

        if (!q) {
            return ctx.throw(400, 'Search query is required');
        }

        const products = await strapi
            .service('api::product.custom-product')
            .searchAll(q);

        ctx.body = {
            data: products,
            meta: {
                count: products.length,
                query: q,
            },
        };
    },
};