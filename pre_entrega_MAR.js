import process from 'process';

const args = process.argv.slice(2);
const API = 'https://fakestoreapi.com/';


const API_FAKESTORE = async () =>{
    try {

        if (args[0] === 'GET' && args [1] === 'products') {
            const result = await fetch(`${API}products`);
            const data = await result.json();
            console.log(data);


        }else if(args[0] === 'GET' && args[1].startsWith('products/')){
            const id = args[1].split('/')[1];
            const result = await fetch(`${API}products/${id}`);
            const data = await result.json();
            console.log(data);


        }else if(args[0] === 'POST' && args[1] === 'products' && args[2] && args[3]){
            const newProduct = await fetch(`${API}products`,{
                method: 'POST',
                headers: {
                    'Content-Type':'application/json',
                },
                body:JSON.stringify({
                    'title': args[2],
                    'price': args[3]
                })
            });
            const data = await newProduct.json();
            console.log('Producto creado: ',data);


        }else if(args[0] === 'DELETE' && args[1].startsWith('products/')) {
            const id = args[1].split('/')[1];
            const delProcut = await fetch(`${API}products/${id}`,{
                method: 'DELETE'
            })
            const data = delProcut.json();
            console.log(`Producto ${id} eliminado satisfactoriamente!`);
            console.log(data);
        }


    }catch(err){
        console.log('Error al conectarse a la api!');
        console.error(err);
    }
}

API_FAKESTORE();