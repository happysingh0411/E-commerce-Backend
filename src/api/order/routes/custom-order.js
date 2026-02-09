'use strict';

module.exports = {
    routes: [
        {
            method: 'POST',
            path: '/custom-orders/place',
            handler: 'custom-order.placeorder',
            config: {
                policies: [],
            },
        },
        {
            method: 'GET',
            path: '/custom-orders/view',
            handler: 'custom-order.vieworder',
            config: {
                policies: [],
            },
        },
        {
            method: 'GET',
            path: '/custom-orders/admin',
            handler: 'custom-order.adminOrders',
        },
    ],
};
