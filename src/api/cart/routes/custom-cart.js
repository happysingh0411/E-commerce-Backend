'use strict';

module.exports = {
    routes: [
        {
            method: 'POST',
            path: '/custom-cart/add',
            handler: 'custom-cart.addtocart',
            config: {
                policies: [],
            },
        },
        {
            method: 'GET',
            path: '/custom-cart/view',
            handler: 'custom-cart.viewcart',
            config: {
                policies: [],
            },
        },
        {
            method: 'DELETE',
            path: '/custom-cart/remove/:cartItemId',
            handler: 'custom-cart.removefromcart',
            config: {
                policies: [],
            },
        }
    ]
}