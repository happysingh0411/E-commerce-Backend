'use strict';

module.exports = {
    async addtocart(ctx) {
        try {
            const user = ctx.state.user;
            const { productId, quantity } = ctx.request.body;

            if (!productId || !quantity) {
                ctx.throw(400, 'ProductId and quantity are required');
            }

            const cartItem = await strapi
                .service('api::cart.custom-cart')
                .addtocart(user.id, productId, quantity);

            ctx.body = {
                message: 'Product added to cart',
                cartItem: {
                    id: cartItem.id,
                    quantity: cartItem.quantity,
                    product: {
                        id: cartItem.product.id,
                        name: cartItem.product.name,
                        price: cartItem.product.price,
                    },
                    user: {
                        id: cartItem.cart.user.id,
                        username: cartItem.cart.user.username,
                        email: cartItem.cart.user.email,
                    },
                },
            };

        } catch (error) {
            strapi.log.error(error);
            ctx.throw(400, error.message || 'Unable to add to cart');
        }
    },

    async viewcart(ctx) {
        try {
            const userId = ctx.state.user.id;

            const cart = await strapi
                .service('api::cart.custom-cart')
                .viewcart(userId);

            if (!cart) {
                ctx.body = {
                    message: 'Cart is empty',
                    items: [],
                    totalPrice: 0,
                };
                return;
            }

            ctx.body = cart;
        } catch (error) {
            strapi.log.error(error);
            ctx.throw(400, error.message || 'Unable to fetch cart');
        }
    },

    async removefromcart(ctx) {
        try {
            const userId = ctx.state.user.id;
            const { cartItemId } = ctx.params;

            const removedItem = await strapi
                .service('api::cart.custom-cart')
                .removefromcart(userId, cartItemId);

            ctx.body = {
                message: 'Item removed from cart',
                removedItem,
            };
        } catch (error) {
            strapi.log.error(error);
            ctx.throw(400, error.message || 'Unable to remove item');
        }
    },
};
