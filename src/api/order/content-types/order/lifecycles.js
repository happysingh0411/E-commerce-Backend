'use strict';

module.exports = {
    async afterCreate(event) {
        try {
            const { result } = event;

            const order = await strapi.entityService.findOne(
                'api::order.order',
                result.id,
                {
                    populate: {
                        user: {
                            fields: ['email', 'username'],
                        },
                    },
                }
            );

            if (!order?.user?.email) return;

            await strapi.plugin('email').service('email').send({
                to: order.user.email,
                subject: `Order Confirmed (#${order.id})`,
                html: `
          <h2>Thank you for your order!</h2>
          <p>Your order has been placed successfully.</p>

          <p><strong>Order ID:</strong> ${order.id}</p>
          <p><strong>Total:</strong> ₹${order.totalamount}</p>
          <p><strong>Status:</strong> ${order.status}</p>
        `,
            });

            strapi.log.info(`Order confirmation email sent for order ${order.id}`);
        } catch (err) {
            strapi.log.error('Order lifecycle email failed', err);
        }
    },
};