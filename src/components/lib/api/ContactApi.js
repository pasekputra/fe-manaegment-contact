export const contactCreate = async (token, { first_name, last_name, email, phone }) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}/contacts`, {

        method: 'POST',
        headers: {

            'Content-Type': 'application/json',
            'Accept': 'aplication/json',
            'Authorization': token
        },

        body: JSON.stringify({

            first_name,
            last_name,
            email,
            phone
        })


    })
}

// end create contact

// contact list

export const contactList = async (token, { name, phone, email, page }) => {

    // digunakan agar mudah menambah query parameter.
    const url = new URL(`${import.meta.env.VITE_API_PATH}/contacts`);

    // jika ada kirimkan parameter
    // menambah parameter ke URL.
    if (name) url.searchParams.append('name', name)
    if (phone) url.searchParams.append('phone', phone)
    if (email) url.searchParams.append('email', email)
    if (page) url.searchParams.append('page', page)

    // Membuat request GET ke endpoint contacts dengan query parameter jika ada
    return await fetch(url, {

        // // Mengambil data (bukan mengirim/ubah)
        method: 'GET',
        headers: {

            // // Minta response dalam format JSON
            'Accept': 'application/json',
            //  // Kirim token autentikasi user
            'Authorization': token
        }
    })

}



// delete contact

export const contactDelete = async (token, id) => {

    return await fetch(`${import.meta.env.VITE_API_PATH}/contacts/${id}`, {
        method: 'DELETE',
        headers: {
            'Accept': 'application/json',
            'Authorization': token
        }
    })
}
// delete contact



// get conatct

export const contactDetail = async (token, id) => {

    return await fetch(`${import.meta.env.VITE_API_PATH}/contacts/${id}`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            'Authorization': token
        }
    })
}
// and get contact


// update contact
// kalau di bagian kurung kurawal itu adalah body nya
export const contactUpdate = async (token, { id, first_name, last_name, email, phone }) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}/contacts/${id}`, {

        method: 'PUT',
        headers: {

            'Content-Type': 'application/json',
            'Accept': 'aplication/json',
            'Authorization': token
        },

        body: JSON.stringify({
            first_name,
            last_name,
            email,
            phone
        })


    })
}
// update contact