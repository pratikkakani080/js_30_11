// fetch()

// CRUD operation

// Create ==> POST
// Read ==> GET
// Update ==> PATCH / PUT
// Delete ==> DELETE

// then..catch
// async..await

// Promise


// const res = fetch('https://jsonplaceholder.typicode.com/photos')
//     .then((res) => res.json())
//     .then((res) => console.log(res))
//     .catch((error) => console.log(error))
// console.log(res);

const getPhotos = async () => {
    try {
        let res = await fetch('https://jsonplaceholder.typicode.com/posts')
        let result = await res.json()
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}
// getPhotos()

const createProduct = async () => {
    try {
        let res = await fetch('https://jsonplaceholder.typicode.com/posts',
            {
                headers: {},
                method: 'POST',
                body: JSON.stringify({
                    title: 'foo',
                    body: 'bar',
                    userId: 1,
                }),
            }
        )
        let result = await res.json()
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

// createProduct()

const updateProduct = async () => {
    try {
        let res = await fetch('https://jsonplaceholder.typicode.com/posts/56',
            {
                headers: { Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30' },
                method: 'PUT',  // PATCH
                body: JSON.stringify({
                    title: 'foo',
                }),
            }
        )
        let result = await res.json()
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

// updateProduct()

const deleteProduct = async () => {
    try {
        let res = await fetch('https://jsonplaceholder.typicode.com/posts/56',
            {
                headers: {},
                method: 'DELETE',
            }
        )
        let result = await res.json()
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

// deleteProduct()