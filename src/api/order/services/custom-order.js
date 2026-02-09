'use strict';

module.exports = {
    async placeorder(userId) {
        const carts = await strapi.entityService.findMany(
            'api::cart.cart',
            {
                filters: { user: userId },
                populate: {
                    user: true,
                    cartitems: {
                        populate: {
                            product: true,
                        },
                    },
                },
            }
        );

        const cart = carts[0];

        if (!cart || cart.cartitems.length === 0) {
            return null;
        }

        let totalAmount = 0;

        for (const item of cart.cartitems) {
            totalAmount += Number(item.product.price) * item.quantity;
        }

        const order = await strapi.entityService.create(
            'api::order.order',
            {
                data: {
                    user: userId,
                    totalamount: totalAmount,
                    status: 'placed',
                },
            }
        );

        for (const item of cart.cartitems) {
            await strapi.entityService.create(
                'api::orderitem.orderitem',
                {
                    data: {
                        order: order.id,
                        product: item.product.id,
                        price: item.product.price,
                        quantity: item.quantity,
                    },
                }
            );

            await strapi.entityService.update(
                'api::product.product',
                item.product.id,
                {
                    data: {
                        stock: item.product.stock - item.quantity,
                    },
                }
            );
        };

        for (const item of cart.cartitems) {
            await strapi.entityService.delete(
                'api::cartitem.cartitem',
                item.id
            );
        };

        return order;
    },

    async vieworder(userId) {
        const orders = await strapi.entityService.findMany(
            'api::order.order',
            {
                filters: { user: userId },
                populate: {
                    orderitems: {
                        populate: {
                            product: {
                                fields: ['id', 'name', 'price'],
                            },
                        },
                    },
                },
            }
        );

        if (!orders.length) {
            return null;
        }

        return orders;
    },

    async ordershistory() {
        return await strapi.entityService.findMany(
            'api::order.order',
            {
                populate: {
                    user: {
                        fields: ['id', 'username', 'email'],
                    },
                    orderitems: {
                        populate: {
                            product: {
                                fields: ['id', 'name', 'price'],
                            },
                        },
                    },
                },
                sort: { createdAt: 'desc' },
            }
        );
    },
};