'use strict';

module.exports = {
    async placeorder(ctx) {
        const user = ctx.state.user;

        const order = await strapi
            .service('api::order.custom-order')
            .placeorder(user.id);

        if (!order) {
            return ctx.badRequest('Cart is empty, cannot place order');
        }

        ctx.body = {
            message: 'Order placed successfully',
            order: {
                id: order.id,
                status: order.status,
                totalamount: order.totalamount,
            },
        };
    },

    async vieworder(ctx) {
        const user = ctx.state.user;

        const orders = await strapi
            .service('api::order.custom-order')
            .vieworder(user.id);

        if (!orders) {
            return ctx.badRequest('No orders found');
        }

        ctx.body = {
            orders: orders.map(order => ({
                id: order.id,
                status: order.status,
                totalamount: order.totalamount,
                items: order.orderitems.map(item => ({
                    quantity: item.quantity,
                    price: item.price,
                    product: item.product,
                })),
            })),
        };
    },

    async adminOrders(ctx) {
        const orders = await strapi
            .service('api::order.custom-order')
            .ordershistory();

        ctx.body = orders;
    },
};
