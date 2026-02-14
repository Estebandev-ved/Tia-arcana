// Script para verificar el JWT directamente
const loginData = {
    email: "admin@latiarcana.com",
    password: "Admin123!"
};

fetch('http://localhost:8080/api/auth/login', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(loginData)
})
    .then(response => response.json())
    .then(data => {
        console.log('=== RESPONSE COMPLETA ===');
        console.log(data);

        if (data.accessToken) {
            console.log('\n=== TOKEN ===');
            console.log('Token (primeros 50 chars):', data.accessToken.substring(0, 50) + '...');

            try {
                // Decodificar el token
                const parts = data.accessToken.split('.');
                console.log('\n=== PARTES DEL TOKEN ===');
                console.log('Header:', parts[0]);
                console.log('Payload:', parts[1]);
                console.log('Signature:', parts[2]);

                // Decodificar payload
                const payload = JSON.parse(atob(parts[1]));
                console.log('\n=== PAYLOAD DECODIFICADO ===');
                console.log('Email (sub):', payload.sub);
                console.log('Role:', payload.role);
                console.log('Issued At:', payload.iat);
                console.log('Expires:', payload.exp);
                console.log('\n=== PAYLOAD COMPLETO ===');
                console.log(payload);

                if (payload.role === 'ADMIN') {
                    console.log('\n✅ EL ROL ESTÁ CORRECTO EN EL TOKEN');
                } else {
                    console.error('\n❌ EL ROL NO ESTÁ EN EL TOKEN O ES INCORRECTO');
                }
            } catch (error) {
                console.error('Error decodificando token:', error);
            }
        }
    })
    .catch(error => {
        console.error('Error en login:', error);
    });
