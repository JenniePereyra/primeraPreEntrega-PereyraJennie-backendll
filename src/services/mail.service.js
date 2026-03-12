import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({

    service: "gmail",

    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
    }

});


export const sendRecoveryEmail = async (email, token) => {

    const recoveryLink = `http://localhost:8080/reset-password?token=${token}`;

    await transporter.sendMail({

        from: process.env.MAIL_USER,

        to: email,

        subject: "Recuperación de contraseña",

        html: `
            <h2>Recuperar contraseña</h2>
            <p>Haz click en el botón para restablecer tu contraseña.</p>

            <a href="${recoveryLink}">
                <button style="
                    background:#000;
                    color:#fff;
                    padding:10px 20px;
                    border:none;
                    cursor:pointer;
                ">
                    Restablecer contraseña
                </button>
            </a>

            <p>Este enlace expirará en 1 hora.</p>
        `
    });

};