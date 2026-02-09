module.exports = {
    email: {
        config: {
            provider: 'nodemailer',
            providerOptions: {
                host: 'smtp.gmail.com',
                port: 587,
                secure: false,
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS,
                },
            },
            settings: {
                defaultFrom: 'no-reply@ecommerce.com',
                defaultReplyTo: 'support@ecommerce.com',
            },
        },
    },
};
