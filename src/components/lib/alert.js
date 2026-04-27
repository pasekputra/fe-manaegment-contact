import Swal from "sweetalert2"

export const alertSuccess = async (message) => {
    return Swal.fire({


        icon: 'success',
        title: 'Success',

        // mesaage yg di kirim dari param me
        text: message,
    })
}


export const alertError = async (message) => {
    return Swal.fire({


        icon: 'error',
        title: 'Ups',

        // mesaage yg di kirim dari param me
        text: message,
    })
}

export const alertConfirm = async (message) => {

    const result = await Swal.fire({

        icon: 'question',
        title: "are you sure delete this data ?",
        message: message,
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, delete it!',
    });

    // resultnya true or false
    return result.isConfirmed;

}