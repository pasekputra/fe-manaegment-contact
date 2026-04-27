// user register
export const userRegister = async ({ username, password, name }) => {

    // Melakukan HTTP request POST ke endpoint /users untuk registrasi user baru
    return await fetch(`${import.meta.env.VITE_API_PATH}/users`, {
        // Menentukan metode HTTP yang digunakan, yaitu POST
        method: 'POST',
        // Menentukan headers agar server tahu data yang dikirim berupa JSON
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
        // Mengirim data user (username, password, name) dalam format JSON
        body: JSON.stringify({
            username,
            password,
            name
        })
    });
}

// end register



// user login
export const userLogin = async ({ username, password }) => {

    // Melakukan HTTP request POST ke endpoint /users untuk login user
    return await fetch(`${import.meta.env.VITE_API_PATH}/users/login`, {
        // Menentukan metode HTTP yang digunakan, yaitu POST
        method: 'POST',
        // Menentukan headers agar server tahu data yang dikirim berupa JSON
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
        // Mengirim data user (username, password) dalam format JSON
        body: JSON.stringify({
            username,
            password
        })
    });
}


// end user login



// for user profile
// must got the token from login response
export const userDetail = async (token) => {

    // Melakukan HTTP request GET ke endpoint /users/current untuk mengambil detail user
    return await fetch(`${import.meta.env.VITE_API_PATH}/users/current`, {
        // Menentukan metode HTTP yang digunakan, yaitu GET
        method: 'GET',
        // Menentukan headers agar server tahu data yang dikirim berupa JSON
        headers: {
            'Accept': 'application/json',
            // PERBAIKAN: Menambahkan "Bearer " di depan token untuk otorisasi
            'Authorization': token,
        }
    });
}


// end user profile


// user update profile

// must these is token and name
export const userUpdateProfile = async (token, { name }) => {

    // Melakukan HTTP request PATCH ke endpoint /users/current untuk update user
    return await fetch(`${import.meta.env.VITE_API_PATH}/users/current`, {
        // Menentukan metode HTTP yang digunakan, yaitu PATCH
        method: 'PATCH',
        // Menentukan headers agar server tahu data yang dikirim berupa JSON
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            // PERBAIKAN: Menambahkan "Bearer " di depan token untuk otorisasi
            'Authorization': token
        },
        // Mengirim data user (name) dalam format JSON
        body: JSON.stringify({
            name,
        })
    });
}


// must these is token and password
export const userUpdatePassword = async (token, { password }) => {

    // Melakukan HTTP request PATCH ke endpoint /users/current untuk update password
    return await fetch(`${import.meta.env.VITE_API_PATH}/users/current`, {
        // Menentukan metode HTTP yang digunakan, yaitu PATCH
        method: 'PATCH',
        // Menentukan headers agar server tahu data yang dikirim berupa JSON
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            // PERBAIKAN: Menambahkan "Bearer " di depan token untuk otorisasi
            'Authorization': token
        },
        // Mengirim data user (password) dalam format JSON
        body: JSON.stringify({
            password,
        })
    });
}



// selete the token to logout
export const userLogout = async (token) => {

    return await fetch(`${import.meta.env.VITE_API_PATH}/users/logout`, {
        method: 'DELETE',
        // Menentukan headers agar server tahu data yang dikirim berupa JSON
        headers: {
            'Accept': 'application/json',
            // PERBAIKAN: Menambahkan "Bearer " di depan token untuk otorisasi
            'Authorization': token
        }

    });
}






