'use strict';

module.exports = {
    async addtocart(userId, productId, quantity) {
        let cart = await strapi.entityService.findMany(
            'api::cart.cart',
            {
                filters: { user: userId },
            }
        );

        cart = cart[0];

        if (!cart) {
            cart = await strapi.entityService.create('api::cart.cart', {
                data: { user: userId },
            });
        }

        const product = await strapi.entityService.findOne(
            'api::product.product',
            productId,
            { fields: ['stock', 'name'] }
        );

        if (!product) {
            throw new Error('Product not found');
        }

        if (product.stock < quantity) {
            throw new Error(`Only ${product.stock} items available`);
        }

        const existingItem = await strapi.entityService.findMany(
            'api::cartitem.cartitem',
            {
                filters: {
                    cart: cart.id,
                    product: productId,
                },
            }
        );

        if (existingItem.length > 0) {
            const item = existingItem[0];

            const newQty = item.quantity + quantity;

            if (newQty > product.stock) {
                throw new Error(`Only ${product.stock} items available`);
            }

            return await strapi.entityService.update(
                'api::cartitem.cartitem',
                item.id,
                {
                    data: { quantity: newQty },
                    populate: {
                        product: {
                            fields: ['id', 'name', 'price'],
                        },
                        cart: {
                            populate: {
                                user: {
                                    fields: ['id', 'username', 'email'],
                                },
                            },
                        },
                    },
                }
            );
        }

        return await strapi.entityService.create(
            'api::cartitem.cartitem',
            {
                data: {
                    cart: cart.id,
                    product: productId,
                    quantity,
                },
                populate: {
                    product: {
                        fields: ['id', 'name', 'price'],
                    },
                    cart: {
                        populate: {
                            user: {
                                fields: ['id', 'username', 'email'],
                            },
                        },
                    },
                },
            }
        );
    },

    async viewcart(userId) {
        const carts = await strapi.entityService.findMany(
            'api::cart.cart',
            {
                filters: { user: userId },
                populate: {
                    cartitems: {
                        populate: {
                            product: {
                                fields: ['id', 'name', 'price'],
                            },
                        },
                    },
                    user: {
                        fields: ['id', 'username', 'email'],
                    },
                },
            }
        );

        const cart = carts[0];

        if (!cart) {
            return null;
        }

        let totalPrice = 0;

        const items = cart.cartitems.map((item) => {
            const price = item.product.price * item.quantity;
            totalPrice += price;

            return {
                id: item.id,
                quantity: item.quantity,
                product: {
                    id: item.product.id,
                    name: item.product.name,
                    price: item.product.price,
                },
            };
        });

        return {
            cartId: cart.id,
            user: cart.user,
            items,
            totalPrice,
        };
    },

    async removefromcart(userId, cartItemId) {
        const cartItem = await strapi.entityService.findOne(
            'api::cartitem.cartitem',
            cartItemId,
            {
                populate: {
                    cart: {
                        populate: {
                            user: { fields: ['id'] },
                        },
                    },
                    product: {
                        fields: ['id', 'name', 'price'],
                    },
                },
            }
        );

        if (!cartItem) {
            throw new Error('Cart item not found');
        }

        if (cartItem.cart.user.id !== userId) {
            throw new Error('Unauthorized');
        }

        await strapi.entityService.delete(
            'api::cartitem.cartitem',
            cartItemId
        );

        return {
            id: cartItem.id,
            quantity: cartItem.quantity,
            product: {
                id: cartItem.product.id,
                name: cartItem.product.name,
                price: cartItem.product.price,
            },
        };
    },
};
