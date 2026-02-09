'use strict';

module.exports = {

    async addproduct(data) {
        const { name, price, description, stock } = data;

        return await strapi.entityService.create('api::product.product',

            {
                data: {
                    name,
                    price,
                    description,
                    stock,
                },
            },
        );
    },

    async removeproduct(id) {
        const product = await strapi.entityService.findOne('api::product.product', id);

        if (!product) {
            throw new Error('product is not found!');
        };

        return await strapi.entityService.delete('api::product.product', id);
    },

    async viewproduct(id) {
        return await strapi.entityService.findOne('api::product.product', id);
    },

    async viewproducts() {
        return await strapi.entityService.findMany('api::product.product');
    },

    async editproduct(id, data) {
        const product = await strapi.entityService.findOne('api::product.product', id);

        if (!product) {
            throw new Error('Product not found');
        }

        return await strapi.entityService.update('api::product.product',
            id,
            { data }
        )
    },

    async byname(name) {
        const products = await strapi.entityService.findMany('api::product.product',
            {
                filters: {
                    name: {
                        $containsi: name,
                    },
                },
            }
        );

        return products.map(product => ({
            id: product.id,
            name: product.name,
            price: product.price,
            description: product.description,
            stock: product.stock
        }));
    },

    async searchAll(search) {
        if (!search || typeof search !== 'string') {
            return [];
        }

        const keyword = search.trim();

        const isNumber = !isNaN(keyword);
        const numberValue = isNumber ? Number(keyword) : null;

        const products = await strapi.entityService.findMany(
            'api::product.product',
            {
                filters: {
                    $or: [
                        { name: { $containsi: keyword } },
                        { description: { $containsi: keyword } },

                        ...(isNumber
                            ? [
                                { price: numberValue },
                                { stock: numberValue },
                            ]
                            : []),
                    ],
                },
            }
        );

        return products.map(product => ({
            id: product.id,
            name: product.name,
            price: product.price,
            description: product.description,
            stock: product.stock
        }));
    },
}