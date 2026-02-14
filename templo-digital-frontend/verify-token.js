// Abre la consola del navegador (F12) y pega este código para verificar tu token JWT:

const token = localStorage.getItem('token');
if (token) {
    const payload = JSON.parse(atob(token.split('.')[1]));
    console.log('Token Payload:', payload);
    console.log('Rol del usuario:', payload.role);
} else {
    console.log('No hay token en localStorage');
}

// Si el rol no aparece o es undefined, necesitas cerrar sesión y volver a iniciar sesión
