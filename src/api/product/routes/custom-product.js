'use strict';

module.exports = {
    routes: [
        {
            method: 'POST',
            path: '/custom-product/add',
            handler: 'custom-product.addproduct'
        },
        {
            method: 'DELETE',
            path: '/custom-product/remove/:id',
            handler: 'custom-product.removeproduct'
        },
        {
            method: 'GET',
            path: '/custom-product/view/:id',
            handler: 'custom-product.viewproduct'
        },
        {
            method: 'GET',
            path: '/custom-product/view',
            handler: 'custom-product.viewproducts'
        },
        {
            method: 'PUT',
            path: '/custom-product/edit/:id',
            handler: 'custom-product.editproduct'
        },
        {
            method: 'GET',
            path: '/custom-product/name',
            handler: 'custom-product.byname'
        },
        {
            method: 'GET',
            path: '/custom-product/search',
            handler: 'custom-product.search',
            config: {
                auth: false,
            }
        }
    ]
}